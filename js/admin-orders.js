/* =========================================================
   CURATED WITH CARE BY M.
   STAGE 8.1 — ADMIN ORDER MANAGEMENT
   Requires admin-orders.html + Supabase client.
   ========================================================= */

(() => {
  "use strict";

  const list = document.getElementById("ordersList");
  const message = document.getElementById("ordersMessage");
  const refreshButton = document.getElementById("refreshOrders");
  const filter = document.getElementById("orderStatusFilter");
  const search = document.getElementById("orderSearch");

  if (!list || !message || typeof supabaseClient === "undefined") {
    console.error("Order dashboard could not initialise.");
    return;
  }

  let orders = [];

  const allowedStatuses = [
    "new",
    "processing",
    "packed",
    "shipped",
    "delivered",
    "cancelled"
  ];

  const statusLabels = {
    new: "New",
    processing: "Processing",
    packed: "Packed",
    shipped: "Shipped",
    delivered: "Delivered",
    cancelled: "Cancelled"
  };

  function setMessage(text, isError = false) {
    message.textContent = text;
    message.classList.toggle("is-error", isError);
  }

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = String(text);
    return element;
  }

  function formatMoney(value, currency = "EUR") {
    const amount = Number(value);
    return new Intl.NumberFormat("en-IE", {
      style: "currency",
      currency: currency || "EUR"
    }).format(Number.isFinite(amount) ? amount : 0);
  }

  function formatDate(value) {
    if (!value) return "Date unavailable";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Date unavailable";
    return new Intl.DateTimeFormat("en-IE", {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(date);
  }

  function normaliseAddress(address) {
    if (!address || typeof address !== "object") return [];
    return [
      address.address,
      address.apartment,
      address.city,
      address.postcode,
      address.country
    ].filter(Boolean);
  }

  function renderOrder(order) {
    const card = makeElement("article", "order-card");

    const top = makeElement("div", "order-card-top");
    const identity = makeElement("div", "order-identity");
    identity.append(
      makeElement("p", "order-number", order.order_number || "Order reference unavailable"),
      makeElement("p", "order-date", formatDate(order.created_at))
    );

    const statusWrap = makeElement("div", "order-status-wrap");
    const statusBadge = makeElement(
      "span",
      "order-payment-status",
      "Payment: " + (order.payment_status || "unknown")
    );
    statusWrap.appendChild(statusBadge);
    top.append(identity, statusWrap);

    const customer = makeElement("div", "order-customer");
    customer.append(
      makeElement("h3", "", order.customer_name || "Customer name unavailable"),
      makeElement("p", "", order.customer_email || "Email unavailable")
    );
    if (order.customer_phone) {
      customer.appendChild(makeElement("p", "", order.customer_phone));
    }

    const addressLines = normaliseAddress(order.delivery_address);
    const address = makeElement("div", "order-address");
    address.appendChild(makeElement("strong", "", "Delivery address"));
    address.appendChild(
      makeElement("p", "", addressLines.length ? addressLines.join(", ") : "No delivery address saved")
    );
    if (order.delivery_method) {
      address.appendChild(makeElement("p", "", "Method: " + order.delivery_method));
    }

    const itemSection = makeElement("div", "order-items");
    itemSection.appendChild(makeElement("strong", "", "Items"));
    const items = Array.isArray(order.items) ? order.items : [];
    if (!items.length) {
      itemSection.appendChild(makeElement("p", "", "No item details saved."));
    } else {
      const itemList = makeElement("ul", "");
      items.forEach(item => {
        const name = item && item.name ? item.name : "Product";
        const quantity = Math.max(0, Number(item && item.quantity) || 0);
        const price = Number(item && item.price) || 0;
        itemList.appendChild(
          makeElement("li", "", `${name} × ${quantity} — ${formatMoney(price * quantity, order.currency)}`)
        );
      });
      itemSection.appendChild(itemList);
    }

    const gift = makeElement("div", "order-gift");
    if (order.is_gift) {
      gift.append(
        makeElement("strong", "", "Gift order"),
        makeElement("p", "", order.gift_message || "No gift message provided.")
      );
    }

    const bottom = makeElement("div", "order-card-bottom");
    const totals = makeElement("div", "order-totals");
    totals.append(
      makeElement("p", "", "Subtotal: " + formatMoney(order.subtotal, order.currency)),
      makeElement("p", "", "Delivery: " + formatMoney(order.delivery, order.currency)),
      makeElement("p", "order-grand-total", "Total: " + formatMoney(order.total, order.currency))
    );

    const controls = makeElement("label", "order-status-control");
    controls.appendChild(makeElement("span", "", "Order progress"));
    const select = document.createElement("select");
    select.setAttribute("aria-label", "Update fulfilment status for " + (order.order_number || "order"));

    allowedStatuses.forEach(status => {
      const option = document.createElement("option");
      option.value = status;
      option.textContent = statusLabels[status];
      option.selected = (order.fulfillment_status || "new") === status;
      select.appendChild(option);
    });

    select.addEventListener("change", () => updateFulfillment(order, select));
    controls.appendChild(select);
    bottom.append(totals, controls);

    card.append(top, customer, address, itemSection);
    if (order.is_gift) card.appendChild(gift);
    card.appendChild(bottom);

    return card;
  }

  function renderOrders() {
    list.replaceChildren();

    const selectedStatus = filter.value;
    const query = search.value.trim().toLowerCase();

    const visibleOrders = orders.filter(order => {
      const status = order.fulfillment_status || "new";
      const matchesStatus = !selectedStatus || selectedStatus === status;
      const searchable = [
        order.order_number,
        order.customer_name,
        order.customer_email
      ].join(" ").toLowerCase();
      return matchesStatus && (!query || searchable.includes(query));
    });

    if (!visibleOrders.length) {
      list.appendChild(
        makeElement("div", "orders-empty", "No orders match your search.")
      );
      return;
    }

    visibleOrders.forEach(order => list.appendChild(renderOrder(order)));
  }

  async function checkAdmin() {
    const { data: sessionData, error: sessionError } =
      await supabaseClient.auth.getSession();

    if (sessionError || !sessionData.session) {
      window.location.replace("admin.html");
      return false;
    }

    const { data: userData, error: userError } =
      await supabaseClient.auth.getUser();

    if (
      userError ||
      !userData.user ||
      userData.user.app_metadata?.role !== "admin"
    ) {
      await supabaseClient.auth.signOut();
      window.location.replace("admin.html");
      return false;
    }

    return true;
  }

  async function loadOrders() {
    setMessage("Loading orders...");
    refreshButton.disabled = true;

    const { data, error } = await supabaseClient
      .from("orders")
      .select([
        "id",
        "order_number",
        "customer_name",
        "customer_email",
        "customer_phone",
        "delivery_address",
        "delivery_method",
        "items",
        "subtotal",
        "delivery",
        "total",
        "currency",
        "payment_status",
        "fulfillment_status",
        "is_gift",
        "gift_message",
        "created_at"
      ].join(","))
      .order("created_at", { ascending: false })
      .limit(100);

    refreshButton.disabled = false;

    if (error) {
      console.error("Could not load orders:", error);
      setMessage(
        "Orders could not be loaded. Check that the Stage 8 SQL migration has been run and admin access is configured.",
        true
      );
      return;
    }

    orders = Array.isArray(data) ? data : [];
    setMessage(`${orders.length} order${orders.length === 1 ? "" : "s"} loaded.`);
    renderOrders();
  }

  async function updateFulfillment(order, select) {
    const newStatus = select.value;
    const previousStatus = order.fulfillment_status || "new";

    if (!allowedStatuses.includes(newStatus) || newStatus === previousStatus) {
      return;
    }

    select.disabled = true;
    setMessage("Updating " + (order.order_number || "order") + "...");

    const { error } = await supabaseClient
      .from("orders")
      .update({
        fulfillment_status: newStatus,
        updated_at: new Date().toISOString()
      })
      .eq("id", order.id);

    select.disabled = false;

    if (error) {
      console.error("Could not update order status:", error);
      select.value = previousStatus;
      setMessage(
        "The order status could not be updated. Check the SQL permissions and try again.",
        true
      );
      return;
    }

    order.fulfillment_status = newStatus;
    setMessage(`${order.order_number || "Order"} updated to ${statusLabels[newStatus]}.`);
    renderOrders();
  }

  refreshButton.addEventListener("click", loadOrders);
  filter.addEventListener("change", renderOrders);
  search.addEventListener("input", renderOrders);

  const logoutButton = document.getElementById("ordersLogout");
  logoutButton.addEventListener("click", async () => {
    await supabaseClient.auth.signOut();
    window.location.replace("admin.html");
  });

  (async () => {
    const allowed = await checkAdmin();
    if (allowed) await loadOrders();
  })();
})();
