const ENDPOINT = "https://script.google.com/macros/s/AKfycbzyZ5-txUUqM-O9T0RysHtcTQDfZAz2pgERT3NeKgGSJHnNaql-ZmKmguOYP2TT1IH5/exec";

let listings = [];
const MARKETPLACE_TOKEN_KEY = "twd_marketplace_session_token";
const getSessionToken = () => localStorage.getItem(MARKETPLACE_TOKEN_KEY) || "";

const grid = document.querySelector("#listingGrid");
const empty = document.querySelector("#empty");
const form = document.querySelector("#listingForm");
const statusBox = document.querySelector("#formStatus");
const marketplaceParams = new URLSearchParams(window.location.search);
const propertyListing = marketplaceParams.get("intent") === "property";
const propertyCategories = new Set(["houses", "land"]);
const isPropertyCategory = category => propertyCategories.has(String(category || "").trim().toLowerCase());
function matchesListingCategory(selected, category) {
  if (!selected) return true;
  return selected === "property" ? isPropertyCategory(category) : category === selected;
}
const listingCategoryFilter = document.querySelector("#category");
const requestedCategory = marketplaceParams.get("category");
if (requestedCategory && Array.from(listingCategoryFilter.options).some(option => option.value === requestedCategory)) {
  listingCategoryFilter.value = requestedCategory;
}
const listingAccountUrl = "marketplace-account.html?next=listing" + (propertyListing ? "&intent=property" : "");
if (propertyListing) {
  const category = form.elements.namedItem("category");
  Array.from(category.options).forEach(option => {
    if (option.value && !isPropertyCategory(option.value)) { option.disabled = true; option.hidden = true; }
  });
  const placeholder = category.querySelector('option[value=""]');
  if (placeholder) placeholder.textContent = "Choose Houses or Land";
  const condition = form.elements.namedItem("condition");
  const forSale = Array.from(condition.options).find(option => option.value === "For Sale");
  if (forSale) { forSale.defaultSelected = true; condition.value = "For Sale"; }
  document.querySelector("#propertyListingHint").hidden = false;
  document.querySelector("#sellerAccountGate a").href = listingAccountUrl;
}


const money = value => {
  const n = Number(value || 0);
  return n > 0
    ? new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(n)
    : "Contact seller";
};

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));
}

function driveFileId(value){const src=String(value||"").trim();const match=src.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?[^#]*?id=)([A-Za-z0-9_-]+)/i)||src.match(/[?&]id=([A-Za-z0-9_-]+)/i);return match?match[1]:""}
function publicImageUrl(value){const src=String(value||"").trim();if(!src)return "";const id=driveFileId(src);return id?"https://drive.google.com/thumbnail?id="+encodeURIComponent(id)+"&sz=w1600":src}
function publicVideoUrl(value){const src=String(value||"").trim();if(!src)return "";const id=driveFileId(src);return id?"https://drive.google.com/uc?export=download&id="+encodeURIComponent(id):src}
function wireVideoPlayers(root){(root||document).querySelectorAll("video").forEach(video=>{video.controls=true;video.playsInline=true;video.muted=true;video.defaultMuted=true;video.loop=true;video.autoplay=true;video.setAttribute("muted","");video.setAttribute("autoplay","");video.setAttribute("loop","");video.setAttribute("playsinline","");video.setAttribute("webkit-playsinline","");video.preload="auto";video.play().catch(()=>{});video.addEventListener("error",()=>{const wrap=video.parentElement;if(!wrap||wrap.querySelector(".video-open-fallback"))return;const link=document.createElement("a");link.className="video-open-fallback";link.href=video.currentSrc||video.src;link.target="_blank";link.rel="noopener noreferrer";link.textContent="This browser cannot play this video format. Open video separately";wrap.appendChild(link)},{once:true})})}
function render() {
  const search = (document.querySelector("#search").value || "").toLowerCase().trim();
  const category = document.querySelector("#category").value;
  const location = document.querySelector("#location").value;

  const rows = listings.filter(item => {
    const seller = String(item.seller || "").toLowerCase();
    const normalizedImages = Array.isArray(item.images) && item.images.length ? item.images : (item.image ? [item.image] : []);
    const types = Array.isArray(item.mediaTypes) ? item.mediaTypes : []; const normalizedVideos = types.reduce((out,t,i)=>String(t).toLowerCase()==="video" && normalizedImages[i] ? out.concat(normalizedImages[i]) : out, []);
    const hasUploadedMedia = normalizedImages.length > 0 || normalizedVideos.length > 0;
    const isCompanyOrDemo = seller.includes("marketplace demo") || seller.includes("system test");
    if (isCompanyOrDemo) return false;
    const haystack = [item.title,item.category,item.location,item.seller].join(" ").toLowerCase();
    return (!search || haystack.includes(search)) && matchesListingCategory(category, item.category) && (!location || item.location.toLowerCase().includes(location.toLowerCase()));
  });

  grid.innerHTML = rows.map(item => {
    try { sessionStorage.setItem("twd_marketplace_listing_" + String(item.id), JSON.stringify(item)); } catch (e) {}
    const title = escapeHtml(item.title);
    const normalizedImages = Array.isArray(item.images) && item.images.length ? item.images : (item.image ? [item.image] : []);
    const types = Array.isArray(item.mediaTypes) ? item.mediaTypes : [];
    const normalizedVideos = types.reduce((out,t,i)=>String(t).toLowerCase()==="video" && normalizedImages[i] ? out.concat(normalizedImages[i]) : out, []);
    const images = normalizedImages.map(publicImageUrl);
    const videos = normalizedVideos.map(publicVideoUrl).filter(Boolean);
    const image = escapeHtml(publicImageUrl(images[0] || ""));
    const categoryText = escapeHtml(item.category);
    const locationText = escapeHtml(item.location);
    const conditionText = escapeHtml(item.condition || "");
    const ownerId = String(item.accountId || item.ownerId || "").trim();
    const wa = "marketplace-listing.html?id=" + encodeURIComponent(item.id) + (ownerId ? "&owner=" + encodeURIComponent(ownerId) : "");
    const gallery = images.slice(0, 5).map((src, index) => '<img src="' + escapeHtml(src) + '" alt="' + title + ' photo ' + (index + 1) + '" loading="eager" decoding="async" data-gallery-src="' + escapeHtml(src) + '">').join("");
    const videoBlock = videos.length ? '<div class="listing-videos">' + videos.slice(0, 2).map((src, index) => '<video controls autoplay muted loop preload="auto" playsinline webkit-playsinline src="' + escapeHtml(src) + '" aria-label="' + title + ' advertisement video ' + (index + 1) + '"></video>').join("") + '</div>' : "";

    return `<article class="listing">
      <div class="listing-media">
        ${images.length ? '<img class="listing-main-image" src="' + image + '" alt="' + title + '" loading="eager" decoding="async">' : '<div class="listing-video-placeholder">VIDEO ADVERTISEMENT</div>'}
        ${images.length > 1 ? '<div class="listing-thumbs">' + gallery + '</div>' : ''}
        ${videoBlock}
      </div>
      <div class="listing-body">
        <span class="tag">${categoryText}</span>
        <h3>${title}</h3>
        <div class="price">${money(item.price)}</div>
        <div class="meta">${locationText} • ${conditionText}</div>
        <a href="${wa}">VIEW FULL LISTING & CHAT SELLER →</a>
      </div>
    </article>`;
  }).join("");

  grid.querySelectorAll("video").forEach(video=>wireVideoPlayers(video.parentElement));
  empty.hidden = rows.length > 0;
  grid.querySelectorAll(".listing").forEach(card => {
    const main = card.querySelector(".listing-main-image");
    card.querySelectorAll(".listing-thumbs img").forEach(thumb => {
      thumb.addEventListener("click", () => {
        const src = thumb.getAttribute("data-gallery-src");
        if (!src || !main) return;
        main.src = src;
        main.classList.remove("listing-image-swap");
        void main.offsetWidth;
        main.classList.add("listing-image-swap");
      });
    });
  });
}

["#search","#category","#location"].forEach(selector => {
  document.querySelector(selector).addEventListener("input", render);
  document.querySelector(selector).addEventListener("change", render);
});

async function loadApprovedListings() {
  try {
    const response = await fetch(ENDPOINT + "?action=listings&_=" + Date.now(), {cache:"no-store"});
    if (!response.ok) throw new Error("Marketplace backend HTTP " + response.status);

    const data = await response.json();
    if (!data || data.ok === false) throw new Error(data.message || "Marketplace backend returned an error.");
    if (Array.isArray(data.listings)) {
      listings = data.listings;
      render();
    }
  } catch (error) {
    console.error("Approved marketplace listings could not be loaded:", error);
    if (empty) { empty.hidden = false; empty.textContent = "Marketplace listings could not be loaded right now. Please refresh and try again."; }
  }
}


// ---------------- LISTING OPTION / EMBEDDED SUBSCRIPTION ----------------
const listingOptionInputs = document.querySelectorAll('input[name="listingOption"]');
const embeddedChoices = document.querySelector("#embeddedSubscriptionChoices");
const selectedPlanBox = document.querySelector("#listingSelectedPlan");
const listingSubmitButton = document.querySelector("#listingSubmitButton");

function setListingOption(option) {
  const paid = option === "subscription";
  embeddedChoices.hidden = !paid;
  document.querySelectorAll(".listing-choice").forEach(card => {
    card.classList.toggle("selected", card.dataset.choice === option);
  });

  if (!paid) {
    selectedPlanBox.textContent = "Free listing selected — no subscription payment required.";
    listingSubmitButton.textContent = "Submit Free Listing for Review";
    return;
  }

  const selected = document.querySelector(".embedded-plan.selected");
  const plan = selected?.dataset.embeddedPlan || "Business — ₦15,000/month";
  selectedPlanBox.innerHTML = "Selected subscription: <strong>" + escapeHtml(plan) + "</strong> — continue to secure payment below.";
  listingSubmitButton.textContent = "Submit Listing & Continue to Subscription";
}

listingOptionInputs.forEach(input => {
  input.addEventListener("change", () => setListingOption(input.value));
});

document.querySelectorAll(".embedded-plan").forEach(card => {
  const button = card.querySelector("button");
  button.addEventListener("click", () => {
    document.querySelectorAll(".embedded-plan").forEach(item => item.classList.remove("selected"));
    card.classList.add("selected");
    const plan = card.dataset.embeddedPlan || "";
    selectedPlanBox.innerHTML = "Selected subscription: <strong>" + escapeHtml(plan) + "</strong> — continue to secure payment below.";
  });
});

form.addEventListener("submit", async event => {
  event.preventDefault();
  const sessionToken = getSessionToken();
  if (!sessionToken) {
    statusBox.textContent = "Please create a marketplace account or sign in before submitting a listing.";
    window.location.href = listingAccountUrl;
    return;
  }

  const files = [...form.photos.files];
  if (!files.length) { statusBox.textContent = "Please select at least one listing attachment."; return; }
  if (files.some(file => file.size === 0)) { statusBox.textContent = "Please remove empty files before submitting."; return; }
  if (listingSubmitButton.disabled) return;
  listingSubmitButton.disabled = true;
  statusBox.textContent = "Creating your listing…";
  try {
    const payload = {}; new FormData(form).forEach((value,key) => { if (key !== "photos") payload[key] = value; }); payload.sessionToken = sessionToken;
    const startResponse = await fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"start_listing",sessionToken,category:payload.category,location:payload.location,title:payload.title,price:payload.price,condition:payload.condition,description:payload.description})});
    const startData = await startResponse.json();
    if (!startData.ok) throw new Error(startData.message || "Could not create the listing.");
    for (let i=0;i<files.length;i++) {
      const file=files[i]; statusBox.textContent="Uploading file "+(i+1)+" of "+files.length+" — "+file.name;
      const uploadResponse=await fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"upload_listing_photo",sessionToken,listingId:startData.listingId,photo:{name:file.name,type:file.type||"application/octet-stream",size:file.size,data:await toBase64(file)}})});
      const uploadData=await uploadResponse.json(); if (!uploadData.ok) throw new Error("Upload rejected for "+file.name+": "+(uploadData.message || "The storage service did not accept this file."));
    }
    statusBox.textContent="Submitting listing for TW&D review…";
    const finalResponse=await fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"finalize_listing",sessionToken,listingId:startData.listingId})});
    const data=await finalResponse.json(); if (!data.ok) throw new Error(data.message || "The marketplace rejected the submission.");
    statusBox.textContent=data.message+(data.listingId ? " Reference: "+data.listingId : "");
    const option=form.querySelector('input[name="listingOption"]:checked')?.value || "free";
    const selectedPlan=document.querySelector(".embedded-plan.selected")?.dataset.embeddedPlan || "Business — ₦15,000/month";
    form.reset(); document.querySelector('input[name="listingOption"][value="free"]').checked=true; setListingOption("free");
    if (option==="subscription") openSubscription(selectedPlan,data.listingId || "");
  } catch (error) { console.error(error); statusBox.textContent=error.message || "Submission failed. The upload may exceed available device memory or storage service limits."; } finally { listingSubmitButton.disabled = false; }
});
function toBase64(file) {
  return new Promise((resolve,reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ---------------- SUBSCRIPTIONS ----------------

const subscriptionModal = document.querySelector("#subscriptionModal");
const subscriptionForm = document.querySelector("#subscriptionForm");
const closeSubscriptionButton = document.querySelector("#closeSubscription");
const subscriptionStatus = document.querySelector("#subscriptionStatus");

function ensureSubscriptionFields() {
  if (!subscriptionForm) return;

  if (!document.querySelector("#subscriptionListingId")) {
    const listingLabel = document.createElement("label");
    listingLabel.innerHTML =
      'Listing ID (optional)<input id="subscriptionListingId" name="listingId" placeholder="Example: TWM-20260927-113732-8940">';
    subscriptionForm.insertBefore(listingLabel, subscriptionForm.querySelector("button"));
  }

  if (!document.querySelector("#subscriptionPaymentReference")) {
    const referenceLabel = document.createElement("label");
    referenceLabel.innerHTML = '<span>Payment / Transaction Reference (optional)</span><input id="subscriptionPaymentReference" name="paymentReference" maxlength="120" placeholder="Enter bank transfer or payment reference if available">';
    subscriptionForm.insertBefore(referenceLabel, subscriptionForm.querySelector("button"));
  }

  if (!document.querySelector("#subscriptionPaymentMethod")) {
    const methodLabel = document.createElement("label");
    methodLabel.innerHTML =
      '<span>Payment method</span><select id="subscriptionPaymentMethod" name="paymentMethod">' +
      '<option value="flutterwave">Flutterwave — Card / Bank / USSD</option>' +
      '<option value="payoneer">Payoneer</option>' +
      '<option value="bank_transfer">Bank Transfer — Moniepoint / Premium Trust Bank</option>' +
      '</select>';
    subscriptionForm.insertBefore(methodLabel, subscriptionForm.querySelector("button"));
  }

  if (!document.querySelector("#subscriptionPaymentBox")) {
    const box = document.createElement("div");
    box.id = "subscriptionPaymentBox";
    box.className = "subscription-payment-box";
    box.hidden = true;
    subscriptionForm.insertBefore(box, subscriptionForm.querySelector("button"));
  }

  const paymentMethod = document.querySelector("#subscriptionPaymentMethod");
  if (paymentMethod && !paymentMethod.dataset.previewBound) {
    paymentMethod.addEventListener("change", updatePaymentMethodPreview);
    paymentMethod.dataset.previewBound = "1";
  }

  updatePaymentMethodPreview();
}

function copyPaymentValue(button) {
  const value = String(button?.dataset.copyValue || "").trim();
  if (!value) return;

  const done = () => {
    const original = button.textContent;
    button.textContent = "Copied ✓";
    button.classList.add("copied");
    setTimeout(() => {
      button.textContent = original || "Copy";
      button.classList.remove("copied");
    }, 1400);
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(value).then(done).catch(() => fallbackCopyPaymentValue(value, done));
  } else {
    fallbackCopyPaymentValue(value, done);
  }
}

function fallbackCopyPaymentValue(value, done) {
  const input = document.createElement("textarea");
  input.value = value;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  input.select();
  try { document.execCommand("copy"); done(); }
  catch (error) { console.error(error); }
  input.remove();
}

function wireCopyPaymentButtons(box) {
  box.querySelectorAll(".copy-payment-btn").forEach(button => {
    button.addEventListener("click", () => copyPaymentValue(button));
  });
}

function bankDetailRow(label, value) {
  return '<div class="bank-payment-row"><div><span>' + escapeHtml(label) + '</span><strong>' + escapeHtml(value) + '</strong></div>' +
    '<button type="button" class="copy-payment-btn" data-copy-value="' + escapeHtml(value) + '">Copy</button></div>';
}

function getFlutterwavePlanDetails(plan) {
  const p = String(plan || "").toLowerCase();
  if (p.indexOf("starter") === 0) return { amount: 5000, label: "Starter", url: "https://flutterwave.com/pay/tpdl5uufd62l" };
  if (p.indexOf("business") === 0) return { amount: 15000, label: "Business", url: "https://flutterwave.com/pay/26nqlxpttr1t" };
  if (p.indexOf("pro") === 0) return { amount: 30000, label: "Pro", url: "https://flutterwave.com/pay/frhgwtnzuaez" };
  return { amount: 0, label: "Subscription", url: "" };
}

function updatePaymentMethodPreview() {
  const method = String(document.querySelector("#subscriptionPaymentMethod")?.value || "flutterwave").toLowerCase();
  const box = document.querySelector("#subscriptionPaymentBox");
  if (!box) return;

  if (method === "flutterwave") {
    const plan = document.querySelector("#subscriptionPlan")?.value || "";
    const details = getFlutterwavePlanDetails(plan);
    box.hidden = false;
    box.innerHTML =
      '<div class="payment-checkout-card">' +
      '<div class="checkout-provider"><span class="provider-mark">FW</span><div><strong>Flutterwave Secure Checkout</strong><small>Powered checkout • Nigeria</small></div><span class="checkout-secure">SECURE</span></div>' +
      '<div class="checkout-amount"><span>Amount due</span><strong>₦' + details.amount.toLocaleString("en-NG") + '</strong><small>' + escapeHtml(details.label) + ' Seller Subscription</small></div>' +
      '<div class="checkout-methods"><span>✓ Card</span><span>✓ Bank Transfer</span><span>✓ USSD</span></div>' +
      '<p class="status">Your plan and amount are already selected. After your subscription request is recorded, you will continue to Flutterwave to complete payment securely.</p>' +
      '<div class="checkout-trust"><span>🔒 Secure checkout</span><span>•</span><span>Payment reference generated by TW&D</span></div>' +
      '</div>';
    return;
  }

  if (method === "bank_transfer") {
    box.hidden = false;
    box.innerHTML =
      '<div class="payment-success">' +
      '<strong>TW&D BANK TRANSFER DETAILS</strong>' +
      '<p class="status">You can make payment directly to either official TW&D company account below. Use the Copy button beside any bank, account name or account number.</p>' +
      '<div class="bank-payment-details">' +
      bankDetailRow("Bank", "Moniepoint") +
      bankDetailRow("Account Name", "TW&D ENGINEERING CONSULT & SERVICES LTD") +
      bankDetailRow("Account Number", "6365401118") +
      '</div>' +
      '<div class="bank-payment-details">' +
      bankDetailRow("Bank", "Premium Trust Bank") +
      bankDetailRow("Account Name", "TW&D ENGINEERING CONSULT & SERVICES LTD") +
      bankDetailRow("Account Number", "0040278142") +
      '</div>' +
      '<p class="status"><strong>Important:</strong> After transfer, keep your receipt. Submit this subscription request, then send the payment receipt and subscription reference to TW&D management for verification and activation.</p>' +
      '</div>';
    wireCopyPaymentButtons(box);
    return;
  }

  box.hidden = false;
  box.innerHTML =
    '<div class="payment-success">' +
    '<strong>PAYONEER PAYMENT</strong>' +
    '<p class="status">Payoneer account: <strong>adedayo.adegboyea@gmail.com</strong> <button type="button" class="copy-payment-btn inline-copy" data-copy-value="adedayo.adegboyea@gmail.com">Copy</button></p>' +
    '<p class="status">Submit your subscription request to receive the secure Payoneer payment link.</p>' +
    '</div>';
  wireCopyPaymentButtons(box);
}
function showPaymentResult(data) {
  const box = document.querySelector("#subscriptionPaymentBox");
  if (!box) return;

  const method = String(data.paymentMethod || "").toLowerCase().trim();
  const paymentUrl = String(data.paymentUrl || data.payoneerUrl || "").trim();
  const reference = escapeHtml(data.subscriptionId || "");

  // FLUTTERWAVE
  if (method === "flutterwave") {
    const plan = document.querySelector("#subscriptionPlan")?.value || "";
    const details = getFlutterwavePlanDetails(plan);
    box.hidden = false;
    box.innerHTML =
      '<div class="payment-checkout-card payment-ready">' +
      '<div class="checkout-provider"><span class="provider-mark">FW</span><div><strong>Payment ready</strong><small>Flutterwave secure checkout</small></div><span class="checkout-secure">READY</span></div>' +
      '<div class="checkout-amount"><span>Amount due</span><strong>₦' + details.amount.toLocaleString("en-NG") + '</strong><small>' + escapeHtml(details.label) + ' Seller Subscription</small></div>' +
      '<a class="checkout-pay-button" href="' + escapeHtml(details.url) + '" target="_blank" rel="noopener noreferrer">Continue to secure payment →</a>' +
      (reference ? '<p class="status">Subscription reference: <strong>' + reference + '</strong></p>' : '') +
      '<p class="checkout-note">Complete payment on Flutterwave, then return to this page. Keep your subscription reference for confirmation.</p>' +
      '</div>';
    return;
  }

  // PAYONEER
  if (method === "payoneer") {
    if (paymentUrl) {
      box.hidden = false;
      box.innerHTML =
        '<div class="payment-success">' +
        '<strong>Complete your Payoneer payment</strong>' +
        '<p>Your subscription request has been recorded. Click the button below to continue to the secure Payoneer payment page.</p>' +
        '<a class="primary" href="' + escapeHtml(paymentUrl) + '" target="_blank" rel="noopener noreferrer">Pay with Payoneer →</a>' +
        '<p class="status">Payoneer account: <strong>adedayo.adegboyea@gmail.com</strong></p>' +
        (reference ? '<p class="status">Subscription reference: <strong>' + reference + '</strong></p>' : '') +
        '</div>';
    } else {
      box.hidden = false;
      box.innerHTML =
        '<div class="payment-success">' +
        '<strong>Payoneer payment</strong>' +
        '<p>Your subscription request has been recorded. Payoneer is configured for <strong>adedayo.adegboyea@gmail.com</strong>, but the secure payment link still needs to be added by management.</p>' +
        (reference ? '<p class="status">Subscription reference: <strong>' + reference + '</strong></p>' : '') +
        '</div>';
    }
    return;
  }

  // NIGERIAN BANK TRANSFER
  if (method === "bank_transfer") {
    const bank = data.bankTransfer || {};
    const primary = bank.primary || {};
    const secondary = bank.secondary || {};
    const primaryName = primary.bankName || "Moniepoint";
    const primaryAccountName = primary.accountName || "TW&D ENGINEERING CONSULT & SERVICES LTD";
    const primaryAccountNumber = primary.accountNumber || "6365401118";
    const secondaryName = secondary.bankName || "Premium Trust Bank";
    const secondaryAccountName = secondary.accountName || "TW&D ENGINEERING CONSULT & SERVICES LTD";
    const secondaryAccountNumber = secondary.accountNumber || "0040278142";

    box.hidden = false;
    box.innerHTML =
      '<div class="payment-success">' +
      '<strong>Complete your bank transfer</strong>' +
      '<p>Your subscription request has been recorded. You may transfer the subscription amount to either TW&D account below. Copy the details directly from this screen.</p>' +
      '<div class="bank-payment-details">' +
      bankDetailRow("Bank", primaryName) +
      bankDetailRow("Account Name", primaryAccountName) +
      bankDetailRow("Account Number", primaryAccountNumber) +
      '</div>' +
      '<div class="bank-payment-details">' +
      bankDetailRow("Bank", secondaryName) +
      bankDetailRow("Account Name", secondaryAccountName) +
      bankDetailRow("Account Number", secondaryAccountNumber) +
      '</div>' +
      '<p class="status">After payment, send your transfer receipt and subscription reference to TW&D management for verification and activation.</p>' +
      (reference ? '<p class="status">Subscription reference: <strong>' + reference + '</strong></p>' : '') +
      '</div>';
    wireCopyPaymentButtons(box);
    return;
  }

  box.hidden = false;
  box.innerHTML =
    '<strong>Payment instructions</strong>' +
    '<p>Your subscription request has been recorded. Please follow the payment instructions provided.</p>' +
    (reference ? '<p class="status">Subscription reference: ' + reference + '</p>' : '');
}

function openSubscription(plan, listingId = "") {
  if (!subscriptionModal || !subscriptionForm) return;

  ensureSubscriptionFields();

  const planInput = document.querySelector("#subscriptionPlan");
  const sellerInput = document.querySelector("#subscriptionSeller");
  const emailInput = document.querySelector("#subscriptionEmail");
  const phoneInput = document.querySelector("#subscriptionPhone");
  const listingInput = document.querySelector("#subscriptionListingId");
  const paymentMethod = document.querySelector("#subscriptionPaymentMethod");
  const paymentBox = document.querySelector("#subscriptionPaymentBox");

  planInput.value = plan || "";
  sellerInput.value = "";
  emailInput.value = "";
  phoneInput.value = "";
  listingInput.value = listingId || "";
  paymentMethod.value = "flutterwave";
  paymentBox.hidden = true;
  paymentBox.innerHTML = "";
  subscriptionStatus.textContent = "";
  updatePaymentMethodPreview();

  subscriptionModal.hidden = false;
  sellerInput.focus();
}

document.querySelectorAll("[data-plan]").forEach(button => {
  button.addEventListener("click", () => {
    openSubscription(
      button.dataset.plan || "",
      button.dataset.listingId || ""
    );
  });
});

function closeSubscription() {
  if (subscriptionModal) subscriptionModal.hidden = true;
}

if (closeSubscriptionButton) {
  closeSubscriptionButton.addEventListener("click", closeSubscription);
}

if (subscriptionModal) {
  subscriptionModal.addEventListener("click", event => {
    if (event.target.id === "subscriptionModal") closeSubscription();
  });
}

if (subscriptionForm) {
  subscriptionForm.addEventListener("submit", async event => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const payload = {
      action: "subscribe",
      plan: String(formData.get("plan") || "").trim(),
      sellerName: String(formData.get("sellerName") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      listingId: String(formData.get("listingId") || "").trim(),
      paymentMethod: String(formData.get("paymentMethod") || "payoneer").trim(),
      paymentReference: String(formData.get("paymentReference") || "").trim(),
      sessionToken: getSessionToken()
    };

    if (!payload.sellerName || !payload.email || !payload.phone || !payload.plan) {
      subscriptionStatus.textContent = "Please complete all required fields.";
      return;
    }

    subscriptionStatus.textContent = "Recording your subscription request securely…";

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: {"Content-Type":"text/plain;charset=utf-8"},
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data.message || "Subscription request failed.");
      }

      subscriptionStatus.textContent =
        (data.message || "Subscription request received.") +
        (data.subscriptionId ? " Reference: " + data.subscriptionId : "");

      if (data.subscriptionId) {
        // Retain the previously deployed checkout if the new evidence API is unavailable.
        let evidenceReady=false;try{const check=await fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"subscription_payment_ready"})});const capability=await check.json();evidenceReady=capability.ok===true&&capability.version===2}catch{}
        if(evidenceReady){window.location.assign("marketplace-payment.html?subscription="+encodeURIComponent(data.subscriptionId));return;}
      }
      showPaymentResult(data);

      if (data.subscriptionId) {
        const oldReference = subscriptionForm.querySelector('input[name="subscriptionReference"]');
        if (oldReference) oldReference.remove();

        const hiddenReference = document.createElement("input");
        hiddenReference.type = "hidden";
        hiddenReference.name = "subscriptionReference";
        hiddenReference.value = data.subscriptionId;
        subscriptionForm.appendChild(hiddenReference);
      }
    } catch (error) {
      console.error(error);
      subscriptionStatus.textContent =
        error.message || "Unable to send the subscription request.";
    }
  });
}

render();
loadApprovedListings();

async function hydrateMarketplaceAccount(){const t=getSessionToken();const gate=document.querySelector("#sellerAccountGate");if(!t){return;}try{const r=await fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"me",sessionToken:t})});const d=await r.json();if(!d.ok)return;const u=d.user||{};const seller=form.querySelector("[name=\"sellerName\"]"),email=form.querySelector("[name=\"email\"]"),phone=form.querySelector("[name=\"phone\"]");if(seller){seller.value=u.businessName||u.fullName||"";seller.readOnly=true}if(email){email.value=u.email||"";email.readOnly=true}if(phone){phone.value=u.phone||"";phone.readOnly=true}if(gate)gate.innerHTML="<strong>Seller account connected</strong><p>"+escapeHtml(u.businessName||u.fullName)+" is signed in. Your listing will be attached to this account.</p><a href=\"marketplace-account.html\">Manage Account</a>"}catch(e){console.log(e)}}
hydrateMarketplaceAccount();
