console.log("🚀 Content script loaded!");

// function getEmailFromZoho() {
//   const emailElem = document.querySelector('[data-eid]');
//   return emailElem ? emailElem.getAttribute('data-eid') : null;
// }


function getFromEmail() {
  const fromElem = document.querySelector('[data-eid]');
  return fromElem ? fromElem.getAttribute('data-eid') : null;
}

function getToEmails() {
  const toElems = document.querySelectorAll('.zmMHdrAdd .jsReciID[data-eid]');
  const emails = [];
  toElems.forEach(elem => {
    const email = elem.getAttribute('data-eid');
    if (email) emails.push(email);
  });
  return emails;
}




// function insertLeadStatus(status, name) {
//   const actionsContainer = document.querySelector('.zmMHoaActions');

//   if (actionsContainer && !document.querySelector('#lead-status-badge')) {
//     const statusDiv = document.createElement("a"); // Make it a link
//     statusDiv.id = "lead-status-badge";
//     statusDiv.innerText = "🔖 Lead Status: " + status;

//     if (name) {
//       statusDiv.href = `https://core.excitor.tech/app/lead/${name}`;
//       statusDiv.target = "_blank"; // Open in new tab
//       statusDiv.style.cursor = "pointer";
//       statusDiv.title = "Click to view lead in ERP";
//     }

//     // Define colors
//     let color = "#0b5394";
//     let background = "#e0ecf7";

//     if (status === "Not Found") {
//       color = "#b00020";
//       background = "#fbeaea";

//     } else if (status === "Opportunity") {
//       color = "#0b8457";
//       background = "#e6f4ea";
//     }

//     statusDiv.style.cssText += `
//       font-weight: bold;
//       color: ${color};
//       background: ${background};
//       border-radius: 4px;
//       padding: 4px 8px;
//       margin-top: 6px;
//       font-size: 12px;
//       display: inline-block;
//       text-decoration: none;
//     `;

//     actionsContainer.appendChild(statusDiv);
//     console.log("✅ Lead status badge injected.");
//   }
// }




// function insertLeadStatus(status, name) {
//   const tagContainer = document.querySelector('.zmMHdrData .jsTGNEM');

//   if (tagContainer && !document.querySelector('#lead-status-badge')) {
//     const statusDiv = document.createElement("a");
//     statusDiv.id = "lead-status-badge";
//     statusDiv.innerText = "🔖 Lead Status: " + status;

//     let color = "#0b5394";
//     let background = "#e0ecf7";

//     if (status === "Not Found") {
//       color = "#b00020";
//       background = "#fbeaea";
//       statusDiv.style.cursor = "pointer";
//       statusDiv.title = "Click to create new lead";
//       statusDiv.onclick = () => {
//         const email = getEmailFromZoho();
//         showLeadPopup(email);
//       };
//     } else if (status === "Opportunity") {
//       color = "#0b8457";
//       background = "#e6f4ea";
//     }

//     if (name && status !== "Not Found") {
//       statusDiv.href = `https://core.excitor.tech/app/lead/${name}`;
//       statusDiv.target = "_blank";
//       statusDiv.title = "Click to view lead in ERP";
//     }

//     statusDiv.style.cssText = `
//       font-weight: bold;
//       color: ${color};
//       background: ${background};
//       border-radius: 4px;
//       padding: 4px 8px;
//       margin-left: 8px;
//       font-size: 12px;
//       display: inline-block;
//       text-decoration: none;
//     `;

//     tagContainer.appendChild(statusDiv);
//     console.log("✅ Lead status badge injected next to tag.");
//   }
// }




// function showLeadPopup(defaultEmail) {
//   if (document.querySelector('#lead-popup')) return; // Avoid duplicates

//   const popup = document.createElement('div');
//   popup.id = 'lead-popup';
//   popup.innerHTML = `
//     <div style="
//       position: fixed;
//       top: 20%;
//       left: 50%;
//       transform: translateX(-50%);
//       background: white;
//       border: 1px solid #ccc;
//       padding: 20px;
//       z-index: 9999;
//       box-shadow: 0 0 10px rgba(0,0,0,0.2);
//       border-radius: 10px;
//       width: 300px;
//     ">
//       <h3>Create New Lead</h3>
//       <label>Name: <input id="lead-name" type="text" style="width: 100%;" /></label><br/><br/>
//       <label>Company: <input id="lead-company" type="text" style="width: 100%;" /></label><br/><br/>
//       <label>Email: <input id="lead-email" type="text" value="${defaultEmail}" style="width: 100%;" /></label><br/><br/>
//       <label>Phone: <input id="lead-phone" type="text" style="width: 100%;" /></label><br/><br/>
//       <button id="submit-lead">Submit</button>
//       <button id="close-lead-popup" style="margin-left: 10px;">Cancel</button>
//     </div>
//   `;
//   document.body.appendChild(popup);

//   document.getElementById('close-lead-popup').onclick = () => popup.remove();

//   document.getElementById('submit-lead').onclick = () => {
//     const lead = {
//       lead_name: document.getElementById('lead-name').value,
//       company_name: document.getElementById('lead-company').value,
//       email_id: document.getElementById('lead-email').value,
//       phone: document.getElementById('lead-phone').value,
//       status: "Open",
//       source: "Website"
//     };

//     chrome.runtime.sendMessage({ type: "createLead", lead }, (response) => {
//       if (response.success) {
//         alert("✅ Lead created successfully!");
//         popup.remove();
//         location.reload();
//       } else {
//         alert("❌ Failed to create lead.");
//       }
//     });
//   };
// }


function insertLeadStatus(status, name, label = "", email = "", name_Opp, status_Opp) {
  const tagContainer = document.querySelector('.zmMHdrData .jsTGNEM');
  if (!tagContainer) return;

  const id = `lead-status-badge-${label}-${email}`;
  if (document.querySelector(`#${CSS.escape(id)}`)) return;

  const statusDiv = document.createElement("a");

  // Custom label for opportunity
  if (status === "Opportunity") {
    statusDiv.innerText = `${label} (${email}): Opportunity Status = ${status_Opp}`;
  } else {
    statusDiv.innerText = `${label} (${email}): ${status}`;
  }


  let color = "#0b5394";
  let background = "#e0ecf7";

  if (status === "Not Found") {
    color = "#b00020";
    background = "#fbeaea";
    statusDiv.title = "Click to create new lead";
    statusDiv.onclick = () => showLeadPopup(email);
  } else if (status === "Opportunity") {
    color = "#0b8457";
    background = "#e6f4ea";
  }

  if (name && status !== "Not Found") {
    statusDiv.title = `Click to view ${status} in ERP`;
    statusDiv.onclick = () => {
      const path = status === "Opportunity"
        ? `opportunity/${name_Opp}`
        : `lead/${name}`;
      window.open(`https://core.excitor.tech/app/${path}`, '_blank');
    };
  }

  statusDiv.style.cssText = `
    font-weight: bold;
    color: ${color};
    background: ${background};
    border-radius: 4px;
    padding: 4px 8px;
    margin-left: 8px;
    margin-top: 4px;
    font-size: 12px;
    display: inline-block;
    text-decoration: none;
    cursor: pointer;
  `;

  tagContainer.appendChild(statusDiv);
  console.log(`✅ Lead status (${label}) badge injected for ${email}`);
}






function showToast(message, type = 'success') {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.style.position = 'fixed';
    toastContainer.style.top = '20px';
    toastContainer.style.right = '20px';
    toastContainer.style.zIndex = '10000';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.textContent = message;
  toast.style.background = type === 'success' ? '#28a745' : '#dc3545';
  toast.style.color = '#fff';
  toast.style.padding = '10px 16px';
  toast.style.marginBottom = '10px';
  toast.style.borderRadius = '4px';
  toast.style.boxShadow = '0 2px 6px rgba(0,0,0,0.15)';
  toast.style.fontSize = '14px';
  toast.style.opacity = '0';
  toast.style.transition = 'opacity 0.3s ease-in-out';

  toastContainer.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}



function extractCompanyFromEmail(email) {
  const domainPart = email.split('@')[1];
  if (!domainPart) return "";

  const namePart = domainPart.split('.')[0];
  if (!namePart) return "";

  // Insert space before capital letters and capitalize first letters
  return namePart
    .replace(/([a-z])([A-Z])/g, '$1 $2') // e.g., planIndia → plan India
    .replace(/[^a-zA-Z ]/g, ' ')         // remove non-letter characters
    .replace(/\b\w/g, char => char.toUpperCase()); // capitalize words
}




function extractNameFromEmail(email) {
  const namePart = email.split('@')[0]; // e.g., "nitin" or "nitin.s"
  const [first, last] = namePart.includes('.')
    ? namePart.split('.')
    : [namePart, ''];
  return {
    firstName: capitalize(first),
    lastName: capitalize(last)
  };
}

function capitalize(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}







// function showLeadPopup(defaultEmail) {
//   if (document.querySelector('#lead-popup')) return; // Avoid duplicates

//   const { firstName, lastName } = extractNameFromEmail(defaultEmail);

//   const popup = document.createElement('div');
//   popup.id = 'lead-popup';
//   popup.innerHTML = `
//     <div style="
//   position: fixed;
//   top: 20%;
//   left: 50%;
//   transform: translateX(-50%);
//   background: white;
//   border: 1px solid #ccc;
//   padding: 20px;
//   z-index: 9999;
//   box-shadow: 0 0 10px rgba(0,0,0,0.2);
//   border-radius: 10px;
//   width: 300px;
// ">


//       <h3 style="margin-top: 0;">Create New Lead</h3>

// <div style="margin-bottom: 12px;">
//   <label style="display: block; margin-bottom: 4px;">First Name</label>
//   <input id="lead-first-name" type="text" value="${firstName}" style="width: 100%; padding: 6px; border: 1px solid #ccc; border-radius: 4px;" />
// </div>

// <div style="margin-bottom: 12px;">
//   <label style="display: block; margin-bottom: 4px;">Last Name</label>
//   <input id="lead-last-name" type="text" value="${lastName}" style="width: 100%; padding: 6px; border: 1px solid #ccc; border-radius: 4px;" />
// </div>

//       <div style="margin-bottom: 12px;">
//         <label style="display: block; margin-bottom: 4px;">Company</label>
//         <input id="lead-company" type="text" value="${extractCompanyFromEmail(defaultEmail)}" style="width: 100%;" />
//       </div>

//       <div style="margin-bottom: 12px;">
//         <label style="display: block; margin-bottom: 4px;">Email</label>
//         <input id="lead-email" type="text" value="${defaultEmail}" style="width: 100%; padding: 6px; border: 1px solid #ccc; border-radius: 4px;" />
//       </div>

//        <div style="margin-bottom: 20px;">
//   <label style="display: block; margin-bottom: 4px;">Phone</label>
//   <div style="display: flex;">
//     <select id="country-code" style="padding: 6px; border: 1px solid #ccc; border-radius: 4px 0 0 4px; width: 80px;">
//       <option value="+91">+91 🇮🇳</option>
//       <option value="+1">+1 🇺🇸</option>
//       <option value="+44">+44 🇬🇧</option>
//       <option value="+61">+61 🇦🇺</option>
//       <option value="+971">+971 🇦🇪</option>
//       <!-- Add more as needed -->
//     </select>
//     <input id="lead-phone" type="text" placeholder="Phone number" 
//            style="flex: 1; padding: 6px; border: 1px solid #ccc; border-left: none; border-radius: 0 4px 4px 0;" />
//   </div>
// </div>

//       <div style="text-align: right;">
//   <button id="submit-lead" style="padding: 6px 12px; background-color: #007bff; color: #fff; border: none; border-radius: 4px; cursor: pointer;">
//     OK
//   </button>
//   <button id="close-lead-popup" style="padding: 6px 12px; margin-left: 8px; background-color: #6c757d; color: #fff; border: none; border-radius: 4px; cursor: pointer;">
//     Cancel
//   </button>
// </div>
//     </div>
//   `;

//   document.body.appendChild(popup);

//   document.getElementById('close-lead-popup').onclick = () => popup.remove();

// document.getElementById('submit-lead').onclick = () => {
//   const lead = {
//     lead_name:
//       document.getElementById('lead-first-name').value + ' ' +
//       document.getElementById('lead-last-name').value,
//     company_name: document.getElementById('lead-company').value,
//     email_id: document.getElementById('lead-email').value,
//     phone: document.getElementById('lead-phone').value,
//     status: "Open",
//     source: "Website"
//   };

//   chrome.runtime.sendMessage({ type: "createLead", lead }, (response) => {
//     if (response.success) {
//       alert("✅ Lead created successfully!");
//       popup.remove();
//       location.reload();
//     } else {
//       alert("❌ Failed to create lead.");
//     }
//   });
// };

// }



document.addEventListener('click', function (event) {
  const popup = document.querySelector('#lead-popup');
  if (popup && !popup.contains(event.target)) {
    popup.style.display = 'none'; // or remove it from DOM
  }
}, { once: true });




function showLeadPopup(defaultEmail) {


  if (document.querySelector('#lead-popup')) return;

  const { firstName, lastName } = extractNameFromEmail(defaultEmail);

  const popup = document.createElement('div');
  popup.id = 'lead-popup';
  popup.innerHTML = `
   <div style="
  position: fixed;
  top: 0%;
  left: 50%;
  transform: translateX(-50%);
  background: #fff;
  border: 1px solid #ccc;
  padding: 24px;
  z-index: 9999;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  border-radius: 8px;
  width: 457px;
  font-family: Arial, sans-serif;
  position: relative;
">
  <button id="popup-close-cross" style="
    position: absolute;
    top: 10px;
    right: 10px;
    background: none;
    border: none;
    font-size: 20px;
    font-weight: bold;
    cursor: pointer;
    color: #888;
  ">&times;</button>

  <h3 style="margin-top: 0;">Add Details</h3>


      <div style="margin-bottom: 12px;">
        <label>First Name</label>
        <input id="lead-first-name" type="text" value="${firstName}" style="width: 100%; padding: 6px;" />
      </div>

      <div style="margin-bottom: 12px;">
        <label>Last Name</label>
        <input id="lead-last-name" type="text" value="${lastName}" style="width: 100%; padding: 6px;" />
      </div>

      <div style="margin-bottom: 12px;">
        <label>Company</label>
        <input id="lead-company" type="text" value="${extractCompanyFromEmail(defaultEmail)}" style="width: 100%; padding: 6px;" />
      </div>

      <div style="margin-bottom: 12px;">
        <label>Email</label>
        <input id="lead-email" type="text" value="${defaultEmail}" style="width: 100%; padding: 6px;" />
      </div>

      <div style="margin-bottom: 12px;">
  <label style="display: block; margin-bottom: 4px;">Lead Status</label>
  <select id="lead-status" style="width: 103%; padding: 6px; ">
    <option>Lead</option>
    <option>Open</option>
    <option>Replied</option>
    <option>Opportunity</option>
    <option>Quotation</option>
    <option>Lost Quotation</option>
    <option>Interested</option>
    <option>Converted</option>
    <option>Do Not Contact</option>
    <option>Lead Allocated</option>
    <option>Fill Organization Data</option>
    <option>Organization Data Filled</option>
    <option>Rescheduled Communication</option>
    <option>Demo Scheduled</option>
    <option>Demo Complete</option>
    <option>Demo Recheduled</option>
    <option>Demo Not Scheduled</option>
    <option>Contacted</option>
    <option>Not Contacted</option>
    <option>Follow Up</option>
    <option>Junk</option>
    <option>Product Enquiry</option>
  </select>
</div>


<div style="margin-bottom: 12px;">
  <label style="display: block; margin-bottom: 4px;">Lead Source</label>
  <select id="lead-source" style="width: 103%; padding: 6px;">
    <option>Mass Mailing</option>
<option>Existing Customer</option>
<option>Exhibition</option>
<option>Customer's Vendor</option>
<option>Cold Calling</option>
<option>Campaign</option>
<option>Advertisement</option>
<option>Website</option>
<option>Walk In</option>
<option>Supplier Reference</option>
<option>Self Generated</option>
<option>Referral</option>
<option>Nitin</option>
<option>My Operator</option>
<option>Mr. Tarun Kohli</option>
<option>Zoho-Nikhat</option>
<option>Zoho-Chaitanya</option>
<option>Zoho- Dhananjaya</option>
<option>Zoho - Abhilash</option>
<option>Zoho</option>
<option>ZOHO- Pranav</option>
<option>ZOHO- Bharani</option>
<option>Zoho WorkFlow</option>

  </select>
</div>





      <div id="product-type-container" style="margin-bottom: 12px; display: none;">
        <label>Product Type</label>
        <select id="product-type" style="width: 103%; padding: 6px;">
          <option value="Zoho">Zoho</option>
          <option value="ERP">ERP</option>
          <option value="MOBILE">MOBILE</option>
         
        </select>
      </div>

  <div style="margin-bottom: 20px; width:471px;">
  <label>Phone</label>
  <div style="display: flex;">
    <select id="country-code" style="width: 80px; padding: 6px;">
      <option value="+91">+91 🇮🇳</option>
      <option value="+1">+1 🇺🇸</option>
      <option value="+44">+44 🇬🇧</option>
      <option value="+61">+61 🇦🇺</option>
      <option value="+971">+971 🇦🇪</option>
    </select>
    <input
      id="lead-phone"
      type="tel"
      inputmode="numeric"
      pattern="[0-9]*"
      placeholder="Phone number"
      maxlength="10"
      style="flex: 1; padding: 6px;" />
  </div>
  <span id="phone-error" style="color: red; font-size: 12px; display: none;">Only numbers are allowed, 10 digits required.</span>
</div>


        <div style="text-align: right;">
  <button id="submit-lead" style="padding: 6px 12px; background-color: #007bff; color: #fff; border: none; border-radius: 4px; cursor: pointer;">
   Submit
  </button>
  <button id="close-lead-popup" style="padding: 6px 12px; margin-left: 8px; background-color: #6c757d; color: #fff; border: none; border-radius: 4px; cursor: pointer;">
    Cancel
  </button>
</div>

    </div>
  `;

  document.body.appendChild(popup);

  document.getElementById('close-lead-popup').onclick = () => popup.remove();
  document.getElementById('popup-close-cross').onclick = () => popup.remove();


  // Show/Hide Product Type
  document.getElementById('lead-status').addEventListener('change', function () {
    document.getElementById('product-type-container').style.display = this.value === 'Opportunity' ? 'block' : 'none';
  });

  // --- Phone validation setup ---
  const phoneInput = document.getElementById('lead-phone');
  const phoneError = document.getElementById('phone-error');
  const submitBtn = document.getElementById('submit-lead');

  // Validate and normalize phone: only digits, and require exactly 10 digits
  function validatePhone() {
    // remove any non-digit chars (handles typing and pastes)
    const digits = (phoneInput.value || '').replace(/\D/g, '');
    if (phoneInput.value !== digits) phoneInput.value = digits;
    const isValid = digits.length === 10;
    phoneError.style.display = isValid ? 'none' : 'inline';
    submitBtn.disabled = !isValid;
    submitBtn.style.opacity = isValid ? '1' : '0.6';
    return isValid;
  }

  phoneInput.addEventListener('input', validatePhone);
  phoneInput.addEventListener('blur', validatePhone);
  // initial validation in case the field was prefilled
  validatePhone();
  // --- end phone validation setup ---

  document.getElementById('submit-lead').onclick = () => {
    const firstName = document.getElementById('lead-first-name').value;
    const lastName = document.getElementById('lead-last-name').value;
    const name = `${firstName} ${lastName}`;
    const source = document.getElementById('lead-source').value;
    const company = document.getElementById('lead-company').value;
    const email = document.getElementById('lead-email').value;
    const status = document.getElementById('lead-status').value;
    const phoneWithCountryCode = document.getElementById('country-code').value + document.getElementById('lead-phone').value;
    const product = document.getElementById('product-type')?.value || '';

    const leadData = {
      lead_name: name,
      company_name: company,
      email_id: email,
      phone_no: phoneWithCountryCode,
      status: status,
      source: source
      // source: "Website"
    };

    const contactData = {
      first_name: firstName,
      last_name: lastName,
      email_id: email,
      phone: phoneWithCountryCode,
      mobile_no: phoneWithCountryCode,
      company_name: company,
      email_ids: [{ email_id: email, is_primary: 1 }],
      phone_nos: [{ phone: phoneWithCountryCode, is_primary_phone: 1, is_primary_mobile_no: 1 }]
    };


    const customerData = {
      customer_name: company,
      email_id: email,
      customer_type: "Company",
      phone: phoneWithCountryCode,
      mobile_no: phoneWithCountryCode,
      company_name: company,
      email_ids: [{ email_id: email, is_primary: 1 }],
      phone_nos: [{ phone: phoneWithCountryCode, is_primary_phone: 1, is_primary_mobile_no: 1 }]
    };

    const today = new Date(); // ✅ Define 'today' first

    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "Septmber", "October", "November", "December" // Note typo: 'Septmber'
    ];

    const expectedStartMonth = monthNames[today.getMonth()];

    // const opportunityData = {
    //   opportunity_from: "Lead",
    //   party_name: leadId,
    //   email_id: email,
    //   phone_no: phoneWithCountryCode,
    //   company_name: company,
    //   status: "Open", // or "Opportunity", depending on your ERP setup
    //   expected_start_month: expectedStartMonth,
    //   items: [{
    //     item_code: product,
    //     qty: 1
    //   }]
    // };



    // Replace form with creation options
    const popupContent = document.querySelector('#lead-popup > div');

    popupContent.innerHTML = `
  <button id="popup-close-crossed" style="
    position: absolute;
    top: 10px;
    right: 10px;
    background: none;
    border: none;
    font-size: 20px;
    font-weight: bold;
    cursor: pointer;
    color: #888;
  ">&times;</button>

  <p>What do you want to create?</p>

  <div style="display: flex; gap: 10px; margin-top: 10px; flex-wrap: wrap;">
    <button id="create-lead" style="background-color: #5bc0de; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; flex: 1;">Create Lead</button>

     <button id="create-customer" style="background-color: #6f42c1; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; flex: 1;">Create Contact</button>

    <button id="create-contact" style="background-color: #f0ad4e; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; flex: 1;">Create Customer</button>
    
    <button id="create-customer-opportunity" style="background-color: #28a745; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; flex: 1;">Customer + Opportunity</button>

   
  </div>
`;





    document.getElementById('popup-close-crossed').onclick = () => popup.remove();



    document.getElementById('create-lead').onclick = () => {
      chrome.runtime.sendMessage({ type: "createLead", lead: leadData }, (leadResponse) => {
        showToast(leadResponse.success ? "✅ Lead created!" : "❌ Failed to create lead", leadResponse.success ? "success" : "error");

        if (leadResponse.success) {
          const leadId = leadResponse.leadId;

          if (status === "Opportunity") {
            // Set the party_name dynamically with leadId
            const opportunityData = {
              opportunity_from: "Lead",
              party_name: leadId,
              email_id: leadData.email_id,
              phone_no: leadData.phone,
              company_name: leadData.company_name,
              status: "Open",
              expected_start_month: expectedStartMonth,

            };




            chrome.runtime.sendMessage({ type: "createOpportunity", opportunity: opportunityData }, (oppResponse) => {
              showToast(oppResponse.success ? "✅ Opportunity created!" : "❌ Failed to create opportunity", oppResponse.success ? "success" : "error");
              if (oppResponse.success) popup.remove();
            });
          } else {
            popup.remove();
          }
        }
      });
    };



    document.getElementById('create-contact').onclick = () => {
      chrome.runtime.sendMessage({ type: "createCustomer", customer: customerData }, (response) => {
        showToast(response.success ? "✅ Customer created!" : "❌ Failed to create customer", response.success ? "success" : "error");
        if (response.success) popup.remove();
      });
    };


    document.getElementById('create-customer').onclick = () => {
      const contactData = {
        first_name: leadData.first_name || customerData.customer_name, // adjust as per your structure
        last_name: leadData.last_name || "",
        email_id: leadData.email_id || customerData.email_id,
        phone: leadData.phone || customerData.phone,
        company_name: leadData.company_name || customerData.company_name
      };

      chrome.runtime.sendMessage({ type: "createContact", contact: contactData }, (response) => {
        showToast(response.success ? "✅ Contact created!" : "❌ Failed to create contact", response.success ? "success" : "error");
        if (response.success) popup.remove();
      });
    };




    document.getElementById('create-customer-opportunity').onclick = () => {
      // 1. First create the lead with status "Converted"
      const convertedLeadData = { ...leadData, status: "Converted" };

      chrome.runtime.sendMessage({ type: "createLead", lead: convertedLeadData }, (leadResponse) => {
        showToast(leadResponse.success ? "✅ Lead created (Converted)!" : "❌ Failed to create lead", leadResponse.success ? "success" : "error");

        if (!leadResponse.success) return;

        // 2. Create customer
        chrome.runtime.sendMessage({ type: "createCustomer", customer: customerData }, (customerResponse) => {
          showToast(customerResponse.success ? "✅ Customer created!" : "❌ Failed to create customer", customerResponse.success ? "success" : "error");

          if (!customerResponse.success) return;

          // 3. Create opportunity
          const opportunityData = {
            opportunity_from: "Customer",
            party_name: customerData.customer_name,
            email_id: customerData.email_id,
            phone_no: customerData.phone,
            company_name: customerData.company_name,
            status: "Open",
            expected_start_month: expectedStartMonth,

          };

          chrome.runtime.sendMessage({ type: "createOpportunity", opportunity: opportunityData }, (oppResponse) => {
            showToast(oppResponse.success ? "✅ Opportunity created!" : "❌ Failed to create opportunity", oppResponse.success ? "success" : "error");
            if (oppResponse.success) popup.remove();
          });
        });
      });
    };



  };
}








// function fetchLeadStatus(email) {
//   return new Promise((resolve) => {
//     chrome.runtime.sendMessage(
//       { type: "fetchLeadStatus", email },
//       (response) => {
//         resolve({ status: response.status, name: response.name });
//       }
//     );
//   });
// }


function fetchLeadStatus(email) {
  return new Promise((resolve) => {
    try {
      chrome.runtime.sendMessage(
        { type: "fetchLeadStatus", email },
        (response) => {
          if (chrome.runtime.lastError) {
            console.warn("Extension context invalidated or message failed:", chrome.runtime.lastError.message);
            resolve({ status: "Unknown", name: "" });
            return;
          }
          resolve({ status: response?.status, name: response?.name });
        }
      );
    } catch (err) {
      console.warn("Extension context invalidated (caught):", err);
      resolve({ status: "Unknown", name: "" });
    }
  });
}



function fetchOpportunityStatus(email) {
  return new Promise((resolve) => {
    try {
      chrome.runtime.sendMessage(
        { type: "fetchOpportunityStatus", email },
        (response) => {
          if (chrome.runtime.lastError) {
            console.warn("Extension context invalidated or message failed:", chrome.runtime.lastError.message);
            resolve({ status_Opp: "Unknown", name_Opp: "" });
            return;
          }
          resolve({ status_Opp: response?.status_Opp, name_Opp: response?.name_Opp });
        }
      );
    } catch (err) {
      console.warn("Extension context invalidated (caught):", err);
      resolve({ status_Opp: "Unknown", name_Opp: "" });
    }
  });
}





// async function main() {
//   const email = getEmailFromZoho();
//   if (!email) return;

//   console.log("📧 Email found:", email);

//   const { status, name } = await fetchLeadStatus(email);
//   insertLeadStatus(status, name);
// }



// ✅ MutationObserver to wait for dynamic content to load
// const observer = new MutationObserver(() => {
//   const emailElem = document.querySelector('[data-eid]');
//   const actionsContainer = document.querySelector('.zmMHoaActions');

//   if (emailElem && actionsContainer && !document.querySelector('#lead-status-badge')) {
//     console.log("📬 Detected new email view. Injecting...");
//     main();
//   }
// });

// observer.observe(document.body, {
//   childList: true,
//   subtree: true
// });

const sheetLoggedEmails = new Set();

let currentEmailId = null;
let newEmailId = null;

function getSavedRecords() {
  return JSON.parse(localStorage.getItem("zohoSheetRecords")) || [];
}

function isExactRecordExists(record) {
  const saved = getSavedRecords();
  return saved.some(r =>
    r.fromEmail === record.fromEmail &&
    r.emailId === record.emailId &&
    normalizeMeetingTime(r.meetingTime) === normalizeMeetingTime(record.meetingTime) &&
    r.meetingLink === record.meetingLink
  );
}


function saveRecord(record) {
  const saved = getSavedRecords();
  saved.push(record);
  localStorage.setItem("zohoSheetRecords", JSON.stringify(saved));
}


function normalizeMeetingTime(time) {
  if (!time) return "";

  let cleaned = time
    .replace(/^s:\s*/i, "")
    .replace(/^time[:\-]?\s*/i, "")
    .replace(/^timing[:\-]?\s*/i, "")
    .trim();

  const lower = cleaned.toLowerCase();
  const now = new Date();

  // Helper to format date as YYYY-MM-DD
  const formatDate = (date) => {
    return date.toISOString().split("T")[0];
  };

  // Helper to parse time like 1pm / 1:30 pm
  const parseTime = (hour, minute, ampm) => {
    hour = parseInt(hour, 10);
    minute = minute ? parseInt(minute, 10) : 0;

    if (ampm) {
      if (ampm.toLowerCase() === "pm" && hour !== 12) hour += 12;
      if (ampm.toLowerCase() === "am" && hour === 12) hour = 0;
    }

    return `${hour.toString().padStart(2, "0")}:${minute
      .toString()
      .padStart(2, "0")}`;
  };

  // -----------------------------
  // 🆕 TODAY CASE
  // -----------------------------
  let match = lower.match(/\btoday\b\s*(at)?\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);
  if (match) {
    const date = formatDate(now);
    const timePart = match[2]
      ? parseTime(match[2], match[3], match[4])
      : "00:00";
    return `${date} ${timePart}`;
  }

  // -----------------------------
  // 🆕 TOMORROW CASE
  // -----------------------------
  match = lower.match(/\btomorrow\b\s*(at)?\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);
  if (match) {
    const tomorrow = new Date(now);
    tomorrow.setDate(now.getDate() + 1);

    const date = formatDate(tomorrow);
    const timePart = match[2]
      ? parseTime(match[2], match[3], match[4])
      : "00:00";
    return `${date} ${timePart}`;
  }

  // -----------------------------
  // ✅ DEFAULT (unchanged behavior)
  // -----------------------------
  return cleaned;
}



function htmlToFormattedText(element) {
  const clone = element.cloneNode(true);

  // Remove unwanted elements
  clone.querySelectorAll('style, script, meta, link, img, table').forEach(el => el.remove());

  // Replace <br> with line breaks
  clone.querySelectorAll('br').forEach(br => br.replaceWith('\n'));

  // Block-level spacing
  clone.querySelectorAll('p, div, li, h1, h2, h3').forEach(el => {
    el.prepend('\n');
    el.append('\n');
  });

  // Handle <hr>
  clone.querySelectorAll('hr').forEach(hr => {
    hr.replaceWith('\n\n-----------------------------\n\n');
  });

  return clone.textContent
    .replace(/\n{3,}/g, '\n\n') // normalize spacing
    .trim();
}

async function main() {
  const fromEmail = getFromEmail();
  console.log({ fromEmail });
  if (!fromEmail) return;

  // const projectName = extractCompanyFromEmail(fromEmail);
  currentEmailId = fromEmail;

  const toEmails = [...new Set(getToEmails())];
  console.log({ toEmails });

  const primaryEmailForProject =
    !fromEmail.includes("extensioncrm.com")
      ? fromEmail
      : (toEmails.find(email => !email.includes("extensioncrm.com")) || fromEmail);

  console.log("Primary Email Selected:", primaryEmailForProject);


  newEmailId = primaryEmailForProject;

  // Build project name from selected email
  const projectName = extractCompanyFromEmail(primaryEmailForProject);


  if (true) {
    console.log("📧 From email:", fromEmail);

    const { status, name } = await fetchLeadStatus(fromEmail);

    const emailElem = document.querySelector('[data-eid]');
    // console.log({emailElem});
    // newEmailId = emailElem?.getAttribute('data-eid');

    const title = document.title;
    const emailMatch = title.match(/\(([^)]+)\)/);
    const loggedInEmail = emailMatch ? emailMatch[1] : null;

    const emailBody = document.querySelector('[class*="jsConTent"]');

    // 1️⃣ Collect blockquote content
    // ✅ Previous emails (thread)


    // 2️⃣ Get main email text (without blockquotes)
    const clonedBody = emailBody.cloneNode(true);
    clonedBody.querySelectorAll('blockquote').forEach(bq => bq.remove());

    console.log({ clonedBody })


    const mainText = clonedBody.innerText.trim();

    const blockquoteText = Array.from(
      emailBody.querySelectorAll('blockquote')
    )
      .map(bq => htmlToFormattedText(bq))
      .join('\n\n---- Previous Email ----\n\n');

    // ✅ Final email text (PLAIN TEXT)
    const fullEmailText = `
${mainText}

---- EMAIL THREAD ----

${blockquoteText}
`.trim();

    // 3️⃣ Combine both
    // const fullEmailText = `${mainText}\n\n===== EMAIL THREAD =====\n\n${blockquoteText}`;

    console.log("📧 Full Email Thread:", fullEmailText);

    const meetingLink =
      emailBody.querySelector('a[href^="https://meet.zoho.com/"]')?.href ||
      emailBody.querySelector('a[href^="https://meet.google.com/"]')?.href ||
      emailBody.querySelector('a[href*="teams.microsoft.com"]')?.href ||
      emailBody.querySelector('a[href*="zoom.us"]')?.href;

    const text = emailBody.innerText;

    // 🔥 Normalize ALL weird formatting issues
    const normalizedText = text
      .replace(/\u00A0/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    // 🎯 Extract date-time directly (ignores Time / Timings formatting)
    const timeMatch = normalizedText.match(
      /([A-Za-z]{3},\s+[A-Za-z]{3}\s+\d{1,2},\s+\d{4}\s+\d{1,2}:\d{2}\s*(?:AM|PM))/i
    );




    let meetingTime = timeMatch ? normalizeMeetingTime(timeMatch[1]) : null;

    // ===============================
    // 🆕 APPENDED FALLBACK TIME CASES
    // ===============================

    if (!meetingTime) {
      const fallbackPatterns = [
        // today at 1pm / today 1:30 pm
        /\b(today)\s*(at)?\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i,

        // tomorrow at 3pm
        /\b(tomorrow)\s*(at)?\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i,

        // Dec 20 at 11:45 am
        /\b([A-Za-z]{3,9})\s+(\d{1,2})\s*(at)?\s*(\d{1,2}:\d{2})\s*(am|pm)?\b/i,

        // 20 Dec 2025 11:45
        /\b(\d{1,2})\s+([A-Za-z]{3,9})\s+(\d{4})\s+(\d{1,2}:\d{2})\b/i,

        // Sat Dec 20, 2025 11:45 am – 04:00 pm
        /\b([A-Za-z]{3})\s+([A-Za-z]{3})\s+(\d{1,2}),\s*(\d{4})\s+(\d{1,2}:\d{2})\s*(am|pm)\b/i,

        // 11:45 am / 1 pm
        /\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i
      ];

      for (const pattern of fallbackPatterns) {
        const match = normalizedText.match(pattern);
        if (match) {
          meetingTime = match[0];
          break;
        }
      }
    }

    // 3️⃣ Convert today / tomorrow here
    meetingTime = normalizeMeetingTime(meetingTime);


    if (!meetingTime && meetingLink) {
      meetingTime = "Meeting link present – time not specified in email";
    }



    console.log("🔗 Meeting Link:", meetingLink);
    console.log("⏰ Meeting Time:", meetingTime);

    if (!meetingLink || !meetingTime || !loggedInEmail || !newEmailId) {
      console.log("❌ Missing data — skipping Zoho Sheet row.");
      return;
    }

    // ---------------------------------------------
    // 🚫 CHECK: Skip only if ALL FOUR MATCH
    // ---------------------------------------------
    const recordToCheck = {
      fromEmail: loggedInEmail,
      emailId: newEmailId,
      meetingTime: normalizeMeetingTime(meetingTime),
      fullEmailText,
      meetingLink
    };

    if (isExactRecordExists(recordToCheck)) {
      console.log("⚠️ Exact record exists (all 4 fields match) — skipping.");
      return;
    }

    // ---------------------------------------------
    // ✅ CREATE NEW RECORD IN ZOHO SHEET
    // ---------------------------------------------
    await chrome.runtime.sendMessage(
      {
        type: "zohoSheetAddRow",
        fullEmailText,
        meetingTime,
        fromEmail: loggedInEmail,
        emailId: newEmailId,
        projectName,
        meetingLink
      },
      (response) => {
        console.log("Zoho Sheet row result:", response);

        if (response?.success) {
          saveRecord(recordToCheck);
          console.log("💾 Saved record to localStorage:", recordToCheck);
        }
      }
    );
  }
}




const observer = new MutationObserver(() => {
  const emailElem = document.querySelector('[data-eid]');
  const tagContainer = document.querySelector('.zmMHdrData .jsTGNEM');

  if (!emailElem) {
    console.log("⛔ No email element detected yet.");
    currentEmailId = null;
    return;
  }

  if (!tagContainer) {
    console.log("⛔ Tag container not found - UI may not be fully loaded.");
    return;
  }

  const newEmailId = emailElem.getAttribute('data-eid');

  if (newEmailId && newEmailId !== currentEmailId) {
    console.log("📬 New email detected:", newEmailId);
    main().then(() => {
      currentEmailId = newEmailId;
    });
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
  attributes: true // <-- Add this line
});




// Fallback: Periodically check if badge needs to be injected (handles missed mutations)
setInterval(() => {
  const emailElem = document.querySelector('[data-eid]');
  const tagContainer = document.querySelector('.zmMHdrData .jsTGNEM');
  if (emailElem && tagContainer) {
    const newEmailId = emailElem.getAttribute('data-eid');
    if (newEmailId && newEmailId !== currentEmailId) {
      console.log("⏰ Fallback: Checking for new email via interval:", newEmailId);
      main().then(() => {
        currentEmailId = newEmailId;
      });
    }
  }
}, 2000); // Check every 2 seconds


observer.observe(document.body, {
  childList: true,
  subtree: true
});


// setInterval(() => {
//   const title = document.title;
//   const emailMatch = title.match(/\(([^)]+)\)/);
//   const loggedInEmail = emailMatch ? emailMatch[1] : null;


//   console.log("Logged-in email:", loggedInEmail);
//   const emailBody = document.querySelector('[class*="jsConTent"]');
//   if (emailBody) {
//     const meetingLink =
//       emailBody.querySelector('a[href^="https://meet.zoho.com/"]')?.href;

//     const text = emailBody.innerText;

//     const timeMatch = text.match(/Tim(?:e|ing)\s*[:\-]?\s*(.+?)(?:\(|$)/i);
//     const meetingTime = timeMatch ? timeMatch[1].trim() : null;

//     console.log("🔗 Meeting Link:", meetingLink);
//     console.log("⏰ Meeting Time:", meetingTime);

//     // Send to background
//     // chrome.runtime.sendMessage({
//     //   type: "zohoSheetAddRow",
//     //   meetingLink,
//     //   meetingTime,
//     //   fromEmail: loggedInEmail,
//     //   emailId: newEmailId
//     // });
//   }

// }, 2000);












document.addEventListener("DOMContentLoaded", () => {
  const phoneInput = document.getElementById("lead-phone");
  const phoneError = document.getElementById("phone-error");

  phoneInput.addEventListener("input", () => {
    const value = phoneInput.value;

    // Check if input has non-digit characters
    if (/\D/.test(value)) {
      phoneError.style.display = "inline";
    } else {
      phoneError.style.display = "none";
    }

    // Remove all non-digit characters from input
    phoneInput.value = value.replace(/\D/g, '');

    // Limit to 10 digits
    if (phoneInput.value.length > 10) {
      phoneInput.value = phoneInput.value.slice(0, 10);
    }
  });
});
