(() => {
  const SUPABASE_URL = "https://zjngzcrgwwxevuzuyvjj.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_xxnFQPgGSxItCX_uRQsslg_lkT_twXA";
  const ADMIN_EMAIL = "linktomajidkhan@gmail.com";
  const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    },
  );

  const authPanel = document.getElementById("adminAuth");
  const pendingPanel = document.getElementById("adminPending");
  const dashboard = document.getElementById("adminDashboard");
  const notice = document.getElementById("adminNotice");
  const authForm = document.getElementById("adminAuthForm");
  const productForm = document.getElementById("productForm");
  const productRows = document.getElementById("adminProductRows");
  const orderRows = document.getElementById("adminOrderRows");
  const contactRows = document.getElementById("adminContactRows");
  const saveButton = document.getElementById("saveProduct");
  const orderStatuses = [
    ["pending", "Pending"],
    ["confirmed", "Confirmed"],
    ["processing", "Processing"],
    ["shipped", "Shipped"],
    ["completed", "Completed"],
    ["cancelled", "Cancelled"],
  ];
  const contactStatuses = [
    ["new", "New"],
    ["reviewed", "Reviewed"],
    ["replied", "Replied"],
  ];
  let editingProductId = null;
  let currentProducts = [];
  let currentOrders = [];
  let currentContactMessages = [];

  function showNotice(message, type) {
    notice.textContent = message;
    notice.className = `admin-notice is-${type}`;
    notice.hidden = false;
  }

  function clearNotice() {
    notice.textContent = "";
    notice.hidden = true;
  }

  function setLoading(button, loading, text) {
    button.disabled = loading;
    button.textContent = loading ? "Please wait..." : text;
  }

  async function renderSession(session) {
    clearNotice();
    authPanel.hidden = true;
    pendingPanel.hidden = true;
    dashboard.hidden = true;

    if (!session) {
      authPanel.hidden = false;
      return;
    }

    if (session.user.email?.toLowerCase() !== ADMIN_EMAIL) {
      await supabaseClient.auth.signOut();
      authPanel.hidden = false;
      showNotice("This email is not allowed to use the store admin.", "error");
      return;
    }

    const { data: adminAccess, error } = await supabaseClient
      .from("admin_users")
      .select("user_id")
      .eq("user_id", session.user.id)
      .maybeSingle();

    if (error) {
      authPanel.hidden = false;
      showNotice(
        `Could not verify admin access: ${error.message}. Check that the admin SQL setup has been run.`,
        "error",
      );
      return;
    }

    if (!adminAccess) {
      pendingPanel.hidden = false;
      document.getElementById("adminSignedInEmail").textContent =
        session.user.email || "";
      return;
    }

    dashboard.hidden = false;
    document.getElementById("adminWelcomeEmail").textContent =
      session.user.email || "";
    await loadProducts();
    await loadOrders();
    await loadContactMessages();
  }

  async function loadProducts() {
    const { data, error } = await supabaseClient
      .from("products")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true });

    if (error) {
      showNotice(`Could not load products: ${error.message}`, "error");
      return;
    }

    currentProducts = data || [];
    renderProductRows();
  }

  async function loadOrders() {
    const { data, error } = await supabaseClient
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) {
      showNotice(`Could not load orders: ${error.message}`, "error");
      return;
    }

    currentOrders = data || [];
    renderOrderRows();
  }

  async function loadContactMessages() {
    const { data, error } = await supabaseClient
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) {
      showNotice(`Could not load contact messages: ${error.message}`, "error");
      return;
    }

    currentContactMessages = data || [];
    renderContactRows();
  }

  function renderContactRows() {
    contactRows.replaceChildren();

    if (!currentContactMessages.length) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 4;
      cell.className = "text-center py-4";
      cell.textContent = "No contact messages have been received yet.";
      row.append(cell);
      contactRows.append(row);
      return;
    }

    currentContactMessages.forEach((message) => {
      const row = document.createElement("tr");
      const receivedCell = document.createElement("td");
      receivedCell.textContent = new Date(message.created_at).toLocaleString();

      const senderCell = document.createElement("td");
      const senderName = document.createElement("strong");
      senderName.textContent = message.name;
      const senderEmail = document.createElement("small");
      senderEmail.className = "d-block text-muted";
      senderEmail.textContent = message.email;
      senderCell.append(senderName, senderEmail);

      const messageCell = document.createElement("td");
      messageCell.className = "admin-message-content";
      messageCell.textContent = message.message;

      const statusCell = document.createElement("td");
      const statusControls = document.createElement("div");
      statusControls.className = "d-flex flex-column gap-2";
      const statusSelect = document.createElement("select");
      statusSelect.className = "form-select form-select-sm";
      statusSelect.setAttribute(
        "aria-label",
        `Status for message from ${message.name}`,
      );
      contactStatuses.forEach(([value, label]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        option.selected = value === message.status;
        statusSelect.append(option);
      });
      const saveStatusButton = document.createElement("button");
      saveStatusButton.type = "button";
      saveStatusButton.className = "btn btn-sm btn-outline-secondary";
      saveStatusButton.dataset.contactAction = "status";
      saveStatusButton.dataset.messageId = message.id;
      saveStatusButton.textContent = "Save status";
      statusControls.append(statusSelect, saveStatusButton);
      statusCell.append(statusControls);

      row.append(receivedCell, senderCell, messageCell, statusCell);
      contactRows.append(row);
    });
  }

  function renderOrderRows() {
    orderRows.replaceChildren();

    if (!currentOrders.length) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 7;
      cell.className = "text-center py-4";
      cell.textContent = "No store orders have been submitted yet.";
      row.append(cell);
      orderRows.append(row);
      return;
    }

    currentOrders.forEach((order) => {
      const row = document.createElement("tr");
      const referenceCell = document.createElement("td");
      referenceCell.textContent = String(order.id).slice(0, 8).toUpperCase();

      const createdCell = document.createElement("td");
      createdCell.textContent = new Date(order.created_at).toLocaleString();

      const customerCell = document.createElement("td");
      const customerName = document.createElement("strong");
      customerName.textContent = order.name;
      const customerDetails = document.createElement("small");
      customerDetails.className = "d-block text-muted";
      customerDetails.textContent = `${order.phone} · ${[
        order.city,
        order.area,
        order.street,
        order.address,
        order.country,
      ]
        .filter(Boolean)
        .join(", ")}`;
      customerCell.append(customerName, customerDetails);

      const itemsCell = document.createElement("td");
      itemsCell.textContent = Array.isArray(order.items)
        ? order.items
            .map(
              (item) =>
                `${item.quantity} × ${item.name} (Rs. ${Number(item.unit_price).toLocaleString("en-PK")})`,
            )
            .join(", ")
        : "Order items unavailable";

      const totalCell = document.createElement("td");
      totalCell.textContent = `Rs. ${Number(order.total).toLocaleString("en-PK")}`;

      const paymentCell = document.createElement("td");
      paymentCell.textContent = order.payment_method;
      if (order.payment_reference) {
        const paymentReference = document.createElement("small");
        paymentReference.className = "d-block text-muted";
        paymentReference.textContent = `Ref: ${order.payment_reference}`;
        paymentCell.append(paymentReference);
      }

      const statusCell = document.createElement("td");
      const statusControls = document.createElement("div");
      statusControls.className = "d-flex flex-column gap-2";
      const statusSelect = document.createElement("select");
      statusSelect.className = "form-select form-select-sm";
      statusSelect.setAttribute("aria-label", `Status for order ${referenceCell.textContent}`);
      orderStatuses.forEach(([value, label]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        option.selected = value === order.status;
        statusSelect.append(option);
      });
      const saveStatusButton = document.createElement("button");
      saveStatusButton.type = "button";
      saveStatusButton.className = "btn btn-sm btn-outline-secondary";
      saveStatusButton.dataset.orderAction = "status";
      saveStatusButton.dataset.orderId = order.id;
      saveStatusButton.textContent = "Save status";
      statusControls.append(statusSelect, saveStatusButton);
      statusCell.append(statusControls);

      row.append(
        referenceCell,
        createdCell,
        customerCell,
        itemsCell,
        totalCell,
        paymentCell,
        statusCell,
      );
      orderRows.append(row);
    });
  }

  function renderProductRows() {
    productRows.replaceChildren();

    if (!currentProducts.length) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 5;
      cell.className = "text-center py-4";
      cell.textContent = "No products yet. Use the form to add one.";
      row.append(cell);
      productRows.append(row);
      return;
    }

    currentProducts.forEach((product) => {
      const row = document.createElement("tr");
      const productCell = document.createElement("td");
      const name = document.createElement("strong");
      name.textContent = product.name;
      const category = document.createElement("small");
      category.className = "d-block text-muted";
      category.textContent = product.category;
      productCell.append(name, category);

      const priceCell = document.createElement("td");
      priceCell.textContent = `Rs. ${Number(product.price).toLocaleString("en-PK")}`;

      const typeCell = document.createElement("td");
      typeCell.textContent =
        product.kind === "affiliate"
          ? `${product.retailer || "Retailer"} affiliate`
          : "Store order";

      const statusCell = document.createElement("td");
      const status = document.createElement("span");
      status.className = `status ${product.active ? "confirmed" : "pending"}`;
      status.textContent = product.active ? "Active" : "Hidden";
      statusCell.append(status);

      const actionsCell = document.createElement("td");
      actionsCell.className = "text-end";
      const editButton = document.createElement("button");
      editButton.type = "button";
      editButton.className = "btn btn-sm btn-outline-secondary me-2";
      editButton.dataset.productAction = "edit";
      editButton.dataset.productId = product.id;
      editButton.textContent = "Edit";
      const visibilityButton = document.createElement("button");
      visibilityButton.type = "button";
      visibilityButton.className = "btn btn-sm btn-outline-secondary";
      visibilityButton.dataset.productAction = "toggle";
      visibilityButton.dataset.productId = product.id;
      visibilityButton.textContent = product.active ? "Hide" : "Show";
      actionsCell.append(editButton, visibilityButton);
      row.append(productCell, priceCell, typeCell, statusCell, actionsCell);
      productRows.append(row);
    });
  }

  function resetProductForm() {
    productForm.reset();
    editingProductId = null;
    document.getElementById("productFormTitle").textContent = "Add a product";
    saveButton.textContent = "Add product";
    document.getElementById("cancelProductEdit").hidden = true;
    productForm.elements.active.checked = true;
    productForm.elements.sort_order.value = currentProducts.length + 1;
  }

  function editProduct(product) {
    editingProductId = product.id;
    document.getElementById("productFormTitle").textContent = "Edit product";
    saveButton.textContent = "Save changes";
    document.getElementById("cancelProductEdit").hidden = false;
    productForm.elements.name.value = product.name;
    productForm.elements.category.value = product.category;
    productForm.elements.price.value = product.price;
    productForm.elements.old_price.value = product.old_price ?? "";
    productForm.elements.tag.value = product.tag || "";
    productForm.elements.description.value = product.description || "";
    productForm.elements.image_url.value = product.image_url || "";
    productForm.elements.kind.value = product.kind || "resell";
    productForm.elements.retailer.value = product.retailer || "";
    productForm.elements.affiliate_url.value = product.affiliate_url || "";
    productForm.elements.offer.checked = Boolean(product.offer);
    productForm.elements.active.checked = Boolean(product.active);
    productForm.elements.sort_order.value = product.sort_order ?? 0;
    productForm.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function createProductId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return `product-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  function productValues() {
    const form = productForm.elements;
    const imageUrl = new URL(form.image_url.value);
    if (!["http:", "https:"].includes(imageUrl.protocol)) {
      throw new Error("Image URL must start with http:// or https://.");
    }

    const affiliateUrl = form.affiliate_url.value.trim();
    if (affiliateUrl) {
      const parsedAffiliateUrl = new URL(affiliateUrl);
      if (!["http:", "https:"].includes(parsedAffiliateUrl.protocol)) {
        throw new Error("Affiliate URL must start with http:// or https://.");
      }
    }

    const price = Number(form.price.value);
    const oldPrice = form.old_price.value
      ? Number(form.old_price.value)
      : null;
    if (form.offer.checked && (oldPrice === null || oldPrice <= price)) {
      throw new Error(
        "For an offer, enter an old price that is higher than the current price.",
      );
    }

    return {
      name: form.name.value.trim(),
      category: form.category.value,
      price,
      old_price: oldPrice,
      tag: form.tag.value.trim(),
      description: form.description.value.trim(),
      image_url: imageUrl.href,
      kind: form.kind.value,
      retailer: form.retailer.value.trim(),
      affiliate_url: affiliateUrl,
      offer: form.offer.checked,
      active: form.active.checked,
      sort_order: Number(form.sort_order.value) || 0,
    };
  }

  authForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearNotice();
    const email = authForm.elements.email.value.trim().toLowerCase();
    const password = authForm.elements.password.value;
    const mode = authForm.elements.mode.value;

    if (email !== ADMIN_EMAIL) {
      showNotice("Use the email address authorized for store admin.", "error");
      return;
    }

    const submitButton = authForm.querySelector('[type="submit"]');
    const buttonText =
      mode === "signup" ? "Create admin account" : "Sign in";
    setLoading(submitButton, true, buttonText);

    try {
      if (mode === "signup") {
        const { data, error } = await supabaseClient.auth.signUp({
          email,
          password,
        });
        if (error) throw error;

        if (data.session) {
          await renderSession(data.session);
        } else {
          showNotice(
            "Account created. Check your email and confirm the address, then sign in here.",
            "success",
          );
          authForm.elements.mode.value = "signin";
          authForm.elements.mode.dispatchEvent(new Event("change"));
        }
      } else {
        const { data, error } = await supabaseClient.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        await renderSession(data.session);
      }
    } catch (error) {
      showNotice(`Authentication failed: ${error.message}`, "error");
    } finally {
      setLoading(submitButton, false, buttonText);
    }
  });

  productForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearNotice();
    if (!productForm.reportValidity()) return;

    const buttonText = editingProductId ? "Save changes" : "Add product";
    setLoading(saveButton, true, buttonText);

    try {
      const values = productValues();
      const operation = editingProductId ? "updated" : "added";
      let result;
      if (editingProductId) {
        result = await supabaseClient
          .from("products")
          .update(values)
          .eq("id", editingProductId);
      } else {
        result = await supabaseClient
          .from("products")
          .insert({ id: createProductId(), ...values });
      }
      if (result.error) throw result.error;

      resetProductForm();
      showNotice(`Product ${operation}.`, "success");
      await loadProducts();
    } catch (error) {
      showNotice(`Could not save product: ${error.message}`, "error");
    } finally {
      setLoading(saveButton, false, buttonText);
    }
  });

  document.getElementById("cancelProductEdit").addEventListener("click", () => {
    resetProductForm();
    clearNotice();
  });

  document.getElementById("adminProductRows").addEventListener("click", async (event) => {
    const button = event.target.closest("[data-product-action]");
    if (!button) return;

    const product = currentProducts.find(
      (item) => item.id === button.dataset.productId,
    );
    if (!product) return;

    if (button.dataset.productAction === "edit") {
      editProduct(product);
      return;
    }

    if (button.dataset.productAction === "toggle") {
      button.disabled = true;
      try {
        const { error } = await supabaseClient
          .from("products")
          .update({ active: !product.active })
          .eq("id", product.id);
        if (error) throw error;
        showNotice(
          product.active ? "Product hidden from the store." : "Product is now visible.",
          "success",
        );
        await loadProducts();
      } catch (error) {
        showNotice(`Could not update product visibility: ${error.message}`, "error");
      } finally {
        button.disabled = false;
      }
    }
  });

  orderRows.addEventListener("click", async (event) => {
    const button = event.target.closest('[data-order-action="status"]');
    if (!button) return;

    const order = currentOrders.find((item) => item.id === button.dataset.orderId);
    const status = button.closest("tr").querySelector("select").value;
    if (!order || !orderStatuses.some(([value]) => value === status)) return;

    button.disabled = true;
    try {
      const { error } = await supabaseClient
        .from("orders")
        .update({ status })
        .eq("id", order.id);
      if (error) throw error;
      showNotice("Order status updated.", "success");
      await loadOrders();
    } catch (error) {
      showNotice(`Could not update order status: ${error.message}`, "error");
    } finally {
      button.disabled = false;
    }
  });

  contactRows.addEventListener("click", async (event) => {
    const button = event.target.closest('[data-contact-action="status"]');
    if (!button) return;

    const message = currentContactMessages.find(
      (item) => item.id === button.dataset.messageId,
    );
    const status = button.closest("tr").querySelector("select").value;
    if (!message || !contactStatuses.some(([value]) => value === status)) return;

    button.disabled = true;
    try {
      const { error } = await supabaseClient
        .from("contact_messages")
        .update({ status })
        .eq("id", message.id);
      if (error) throw error;
      showNotice("Contact message status updated.", "success");
      await loadContactMessages();
    } catch (error) {
      showNotice(`Could not update contact message: ${error.message}`, "error");
    } finally {
      button.disabled = false;
    }
  });

  document.getElementById("refreshOrders").addEventListener("click", async (event) => {
    const button = event.currentTarget;
    button.disabled = true;
    try {
      await loadOrders();
    } finally {
      button.disabled = false;
    }
  });

  document
    .getElementById("refreshContactMessages")
    .addEventListener("click", async (event) => {
      const button = event.currentTarget;
      button.disabled = true;
      try {
        await loadContactMessages();
      } finally {
        button.disabled = false;
      }
    });

  document.querySelectorAll("[data-admin-signout]").forEach((button) => {
    button.addEventListener("click", async () => {
      const { error } = await supabaseClient.auth.signOut();
      if (error) {
        showNotice(`Could not sign out: ${error.message}`, "error");
        return;
      }
      resetProductForm();
      await renderSession(null);
    });
  });

  document.getElementById("retryAdminAccess").addEventListener("click", async () => {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) {
      showNotice(`Could not check the session: ${error.message}`, "error");
      return;
    }
    await renderSession(data.session);
  });

  authForm.elements.mode.addEventListener("change", () => {
    const signup = authForm.elements.mode.value === "signup";
    authForm.querySelector('[type="submit"]').textContent = signup
      ? "Create admin account"
      : "Sign in";
    document.getElementById("authIntro").textContent = signup
      ? "Create your store admin account. Confirm your email before signing in."
      : "Sign in with the authorized store admin account.";
  });

  supabaseClient.auth.onAuthStateChange((_event, session) => {
    window.setTimeout(() => {
      renderSession(session).catch((error) => {
        showNotice(`Could not verify admin access: ${error.message}`, "error");
      });
    }, 0);
  });

  supabaseClient.auth.getSession().then(({ data, error }) => {
    if (error) {
      showNotice(`Could not restore the login session: ${error.message}`, "error");
      return;
    }
    return renderSession(data.session);
  });
})();
