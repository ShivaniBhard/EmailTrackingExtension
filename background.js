console.log("background loaded");
setInterval(() => console.log("✅ Background alive"), 5000);


// background.js

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  ``
  if (request.type === "fetchLeadStatus") {
    const email = request.email;
    // console.log("📧 Fetching lead status for email:", email);

    fetch(`https://core.excitor.tech/api/resource/Lead?fields=["*"]&filters=[["email_id","=","${email}"]]`, {
      method: 'GET',
      headers: {
        'Authorization': 'token 6246f439f69674d:23b1bc697398614',
        'Content-Type': 'application/json'
      }
    })
      .then(response => response.json())
      .then(data => {
        const status = data.data.length > 0 ? data.data[0].status : "Not Found";
        const name = data.data.length > 0 ? data.data[0].name : null;
        sendResponse({ status, name });
      })
      .catch(error => {
        console.error("❌ Background fetch error:", error);
        sendResponse({ status: "Error" });
      });

    return true; // keeps message channel open
  }

  if (request.type === "createLead") {
    const lead = request.lead;

    fetch('https://core.excitor.tech/api/resource/Lead', {
      method: 'POST',
      headers: {
        'Authorization': 'token 6246f439f69674d:23b1bc697398614',
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      credentials: 'omit',
      body: JSON.stringify(lead)
    })
      .then(async res => {
        const contentType = res.headers.get("content-type");
        const text = await res.text();
        console.log("🔍 Raw response text:", text);

        if (!contentType || !contentType.includes("application/json")) {
          return sendResponse({ success: false, error: "Invalid content type", raw: text });
        }

        let data;
        try {
          data = JSON.parse(text);
        } catch (err) {
          return sendResponse({ success: false, error: "Failed to parse JSON", raw: text });
        }

        if (data.data) {
          sendResponse({ success: true, leadId: data.data.name });
        } else {
          sendResponse({ success: false, error: data });
        }
      })
      .catch(error => {
        sendResponse({ success: false, error: error.message });
      });

    return true; // Keeps the message channel open
  }


  if (request.type === "createContact") {
    const contact = request.contact;

    fetch('https://core.excitor.tech/api/resource/Contact', {
      method: 'POST',
      headers: {
        'Authorization': 'token 6246f439f69674d:23b1bc697398614',
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      credentials: 'omit',
      body: JSON.stringify(contact)
    })
      .then(async res => {
        const contentType = res.headers.get("content-type");
        const text = await res.text();
        console.log("🔍 Raw contact response text:", text);

        if (!contentType || !contentType.includes("application/json")) {
          return sendResponse({ success: false, error: "Invalid content type", raw: text });
        }

        let data;
        try {
          data = JSON.parse(text);
        } catch (err) {
          return sendResponse({ success: false, error: "Failed to parse JSON", raw: text });
        }

        if (data.data) {
          sendResponse({ success: true });
        } else {
          sendResponse({ success: false, error: data });
        }
      })
      .catch(error => {
        sendResponse({ success: false, error: error.message });
      });

    return true;
  }

  if (request.type === "fetchOpportunityStatus") {
    const email = request.email;
    // console.log("📧 Fetching lead status for email:", email);

    fetch(`https://core.excitor.tech/api/resource/Opportunity?fields=["*"]&filters=[["contact_email","=","${email}"]]`, {
      method: 'GET',
      headers: {
        'Authorization': 'token 6246f439f69674d:23b1bc697398614',
        'Content-Type': 'application/json'
      }
    })
      .then(response => response.json())
      .then(data => {
        const results = data?.data;
        if (Array.isArray(results) && results.length > 0) {
          const status_Opp = results[0].status;
          console.log("📊 Opportunity status:", status_Opp);
          const name_Opp = results[0].name;
          console.log("📊 Opportunity name:", name_Opp);
          sendResponse({ status_Opp, name_Opp });
        } else {
          sendResponse({ status_Opp: "Not Found", name_Opp: null });
        }
      })
      .catch(error => {
        console.error("❌ Background fetch error:", error);
        sendResponse({ status_Opp: "Error", name_Opp: null });
      });

    return true; // keeps message channel open
  }


  if (request.type === "createOpportunity") {
    const opportunity = request.opportunity;

    console.log(opportunity)

    fetch('https://core.excitor.tech/api/resource/Opportunity', {
      method: 'POST',
      headers: {
        'Authorization': 'token 6246f439f69674d:23b1bc697398614',
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      credentials: 'omit',
      body: JSON.stringify(opportunity)
    })
      .then(async res => {
        const contentType = res.headers.get("content-type");
        const text = await res.text();
        console.log("🔍 Raw response text:", text);

        if (!contentType || !contentType.includes("application/json")) {
          console.error("❌ Server did not return JSON. Possible CORS/CSRF or auth error.");
          return sendResponse({ success: false, error: "Invalid content type", raw: text });
        }

        let data;
        try {
          data = JSON.parse(text);
        } catch (err) {
          console.error("❌ JSON parse error:", err);
          return sendResponse({ success: false, error: "Failed to parse JSON", raw: text });
        }

        if (data.data) {
          // console.log("✅ Lead created:", data);
          sendResponse({ success: true });
        } else {
          console.error("❌ ERP Error:", data);
          sendResponse({ success: false, error: data });
        }
      })
      .catch(error => {
        console.error("❌ Network error:", error);
        sendResponse({ success: false, error: error.message });
      });


    return true; // Keep channel open
  }


  if (request.type === "createCustomer") {
    const customer = request.customer;

    fetch('https://core.excitor.tech/api/resource/Customer', {
      method: 'POST',
      headers: {
        'Authorization': 'token 6246f439f69674d:23b1bc697398614',
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      credentials: 'omit',
      body: JSON.stringify(customer)
    })
      .then(async res => {
        const contentType = res.headers.get("content-type");
        const text = await res.text();
        console.log("🔍 Raw customer response text:", text);

        if (!contentType || !contentType.includes("application/json")) {
          return sendResponse({ success: false, error: "Invalid content type", raw: text });
        }

        let data;
        try {
          data = JSON.parse(text);
        } catch (err) {
          return sendResponse({ success: false, error: "Failed to parse JSON", raw: text });
        }

        if (data.data) {
          sendResponse({ success: true });
        } else {
          sendResponse({ success: false, error: data });
        }
      })
      .catch(error => {
        sendResponse({ success: false, error: error.message });
      });

    return true;
  }




//   if (request.type === "zohoSheetAddRow") {

//   // Convert incoming meeting time → MySQL datetime format
//   function toMySQLDatetime(input) {
//     if (!input) return "";

//     // Clean messy formatting
//     const cleaned = input
//       .replace(/\u00A0/g, " ")
//       .replace(/^s:/i, "")
//       .trim();

//     // Try parsing
//     const date = new Date(cleaned);

//     if (isNaN(date.getTime())) {
//       console.error("❌ Invalid date format:", cleaned);
//       return "";
//     }

//     // Format to YYYY-MM-DD HH:mm:ss
//     const pad = n => (n < 10 ? "0" + n : n);

//     return (
//       date.getFullYear() +
//       "-" +
//       pad(date.getMonth() + 1) +
//       "-" +
//       pad(date.getDate()) +
//       " " +
//       pad(date.getHours()) +
//       ":" +
//       pad(date.getMinutes()) +
//       ":" +
//       pad(date.getSeconds())
//     );
//   }

//   const formattedMeetingTime = toMySQLDatetime(request.meetingTime);

//   const meetingSchedule = {
//     from: request.fromEmail || "",
//     to: request.emailId || "",
//     project_name: request.projectName || "",
//     meeting_link: request.meetingLink || "",
//     description: request.fullEmailText || "",
//     meeting_period: formattedMeetingTime,
//     // subject : "Meeting Scheduled via Excitor Chrome Extension" + (request.projectName ? ` - ${request.projectName}` : "")
//   };

//   console.log("📌 Meeting Schedule Payload:", meetingSchedule);

//   fetch("https://core.excitor.tech/api/resource/Meeting Schedule", {
//     method: "POST",
//     headers: {
//       "Authorization": "token 6246f439f69674d:23b1bc697398614",
//       "Content-Type": "application/json",
//       "Accept": "application/json"
//     },
//     credentials: "omit",
//     body: JSON.stringify(meetingSchedule)
//   })
//     .then(async res => {
//       const contentType = res.headers.get("content-type");
//       const text = await res.text();
//       console.log("🔍 Raw response text:", text);

//       if (!contentType || !contentType.includes("application/json")) {
//         return sendResponse({
//           success: false,
//           error: "Invalid content type",
//           raw: text
//         });
//       }

//       let data;
//       try {
//         data = JSON.parse(text);
//       } catch (err) {
//         return sendResponse({
//           success: false,
//           error: "Failed to parse JSON",
//           raw: text
//         });
//       }

//       if (data.data) {
//         sendResponse({
//           success: true,
//           meetingId: data.data.name
//         });
//       } else {
//         sendResponse({
//           success: false,
//           error: data
//         });
//       }
//     })
//     .catch(error => {
//       sendResponse({
//         success: false,
//         error: error.message
//       });
//     });

//   return true;
// }



  if (request.type === "zohoSheetAddRow") {

  // Convert incoming meeting time → MySQL datetime format
  function toMySQLDatetime(input) {
    if (!input) return "";

    // Clean messy formatting
    const cleaned = input
      .replace(/\u00A0/g, " ")
      .replace(/^s:/i, "")
      .trim();

    // Try parsing
    const date = new Date(cleaned);

    if (isNaN(date.getTime())) {
      console.error("❌ Invalid date format:", cleaned);
      return "";
    }

    // Format to YYYY-MM-DD HH:mm:ss
    const pad = n => (n < 10 ? "0" + n : n);

    return (
      date.getFullYear() +
      "-" +
      pad(date.getMonth() + 1) +
      "-" +
      pad(date.getDate()) +
      " " +
      pad(date.getHours()) +
      ":" +
      pad(date.getMinutes()) +
      ":" +
      pad(date.getSeconds())
    );
  }

  const formattedMeetingTime = toMySQLDatetime(request.meetingTime);

  const meetingSchedule = {
    user: request.fromEmail || "",
    contact_person: request.emailId || "",
    party1 : "Extension Technologies", 
     custom_organization_name: request.projectName || "",
    description: request.meetingLink || "",
    starts_on: formattedMeetingTime,
    event_category : "Meeting",
    event_meeting_mode : "Online",
    reference_document_type : "Customer",
    subject : "Meeting Scheduled via Excitor Chrome Extension" + (request.projectName ? ` - ${request.projectName}` : "")
  };

  console.log("📌 Meeting Schedule Payload:", meetingSchedule);

  fetch("https://core.excitor.tech/api/resource/Event", {
    method: "POST",
    headers: {
      "Authorization": "token 6246f439f69674d:23b1bc697398614",
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    credentials: "omit",
    body: JSON.stringify(meetingSchedule)
  })
    .then(async res => {
      const contentType = res.headers.get("content-type");
      const text = await res.text();
      console.log("🔍 Raw response text:", text);

      if (!contentType || !contentType.includes("application/json")) {
        return sendResponse({
          success: false,
          error: "Invalid content type",
          raw: text
        });
      }

      let data;
      try {
        data = JSON.parse(text);
      } catch (err) {
        return sendResponse({
          success: false,
          error: "Failed to parse JSON",
          raw: text
        });
      }

      if (data.data) {
        sendResponse({
          success: true,
          meetingId: data.data.name
        });
      } else {
        sendResponse({
          success: false,
          error: data
        });
      }
    })
    .catch(error => {
      sendResponse({
        success: false,
        error: error.message
      });
    });

  return true;
}











});



