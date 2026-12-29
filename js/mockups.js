/* ==========================================================================
   Domain-Accurate Product UI Mockup Renderers (Illustrative Placeholders)
   --------------------------------------------------------------------------
   Crisp, legible, realistic HTML/CSS/SVG product UI mockups framed in a
   dark editorial studio stage so every thumbnail unmistakably represents
   its real product domain — zero gibberish text, zero unrelated stock art.

   Note: These are illustrative placeholder mockups inspired by each domain.
   Replace with actual redacted product screenshots via `thumbnail` in
   `js/content.js` whenever available.
   ========================================================================== */

(function () {
  function browserTop(urlLabel, dark = false) {
    return `
      <div class="mk-chrome ${dark ? "is-dark" : ""}">
        <div class="mk-dots"><i></i><i></i><i></i></div>
        <div class="mk-url">${urlLabel}</div>
        <div class="mk-chrome-end"></div>
      </div>
    `;
  }

  const MOCKUPS = {
    /* 01 — Property Management System (PMS) */
    pms: () => `
      <div class="mk-stage mk-pms">
        <div class="mk-win">
          ${browserTop("pms.pyolliv.app / dashboard")}
          <div class="mk-shell">
            <aside class="mk-side">
              <div class="mk-logo"><i></i><span>PMS</span></div>
              <div class="mk-nav is-active">Overview</div>
              <div class="mk-nav">Bookings</div>
              <div class="mk-nav">Room Matrix</div>
              <div class="mk-nav">Guests</div>
              <div class="mk-nav">Folios</div>
              <div class="mk-nav">Housekeeping</div>
              <div class="mk-nav">Day-End</div>
            </aside>
            <div class="mk-main">
              <div class="mk-head-row">
                <div>
                  <div class="mk-title">Hotel Operations</div>
                  <div class="mk-sub">Room availability &amp; guest overview</div>
                </div>
                <span class="mk-btn-sm">+ New Booking</span>
              </div>
              <div class="mk-kpis">
                <div class="mk-kpi"><span>In-House</span><strong>42</strong></div>
                <div class="mk-kpi"><span>Available</span><strong>18</strong></div>
                <div class="mk-kpi"><span>Pending</span><strong>09</strong></div>
                <div class="mk-kpi"><span>Housekeeping</span><strong>06</strong></div>
              </div>
              <div class="mk-panel">
                <div class="mk-panel-head"><span>Room Availability Timeline</span><span>Mon – Sat</span></div>
                <div class="mk-cal">
                  <div class="mk-cal-row"><b>101 · Dlx</b><div class="mk-track"><span class="mk-bar b-green" style="left:4%;width:54%;">A. Nair · In-House</span></div></div>
                  <div class="mk-cal-row"><b>102 · Dlx</b><div class="mk-track"><span class="mk-bar b-amber" style="left:30%;width:48%;">R. Kumar · Pending</span></div></div>
                  <div class="mk-cal-row"><b>103 · Sup</b><div class="mk-track"><span class="mk-bar b-slate" style="left:6%;width:32%;">Checked-Out</span><span class="mk-bar b-green" style="left:48%;width:44%;">Walk-In</span></div></div>
                  <div class="mk-cal-row"><b>201 · Ste</b><div class="mk-track"><span class="mk-bar b-red" style="left:16%;width:36%;">Blocked · Maint.</span></div></div>
                  <div class="mk-cal-row"><b>202 · Ste</b><div class="mk-track"><span class="mk-bar b-green" style="left:22%;width:66%;">Corp. Stay · 3 Nights</span></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 02 — AI Annotation Tool Redesign */
    "ai-annotation": () => `
      <div class="mk-stage mk-ai">
        <div class="mk-win is-dark">
          ${browserTop("annotate.clar.ai / workspace / task-104", true)}
          <div class="mk-ai-toolbar">
            <span class="mk-tool is-active">Select</span>
            <span class="mk-tool">Box</span>
            <span class="mk-tool">Polygon</span>
            <span class="mk-tool">AI Assist</span>
            <span class="mk-ai-status">Ready</span>
          </div>
          <div class="mk-ai-body">
            <aside class="mk-ai-queue">
              <div class="mk-q-head">Task Queue</div>
              <div class="mk-q-item is-active"><strong>#104</strong><span>Pending</span></div>
              <div class="mk-q-item"><strong>#105</strong><span>Review</span></div>
              <div class="mk-q-item"><strong>#106</strong><span>Done</span></div>
              <div class="mk-q-item"><strong>#107</strong><span>Queued</span></div>
            </aside>
            <div class="mk-canvas">
              <div class="mk-canvas-bg">
                <div class="mk-bbox bb-1"><span>Label A · 0.94</span></div>
                <div class="mk-bbox bb-2"><span>Label B · 0.89</span></div>
                <div class="mk-bbox bb-3"><span>Region C</span></div>
              </div>
            </div>
            <aside class="mk-ai-insp">
              <div class="mk-q-head">Annotations</div>
              <div class="mk-lbl-row"><i style="background:#38BDF8;"></i><span>Label A</span><b>94%</b></div>
              <div class="mk-lbl-row"><i style="background:#34D399;"></i><span>Label B</span><b>89%</b></div>
              <div class="mk-lbl-row"><i style="background:#FBBF24;"></i><span>Region C</span><b>New</b></div>
              <div class="mk-insp-actions">
                <span class="mk-btn-dark">Revision</span>
                <span class="mk-btn-accent">Approve</span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    `,

    /* 03 — Bus Booking Web Application (Panoramic 2:1 hero composition) */
    "bus-booking": () => `
      <div class="mk-stage mk-bus">
        <div class="mk-win">
          ${browserTop("travel.pyolliv.app / buses / search")}
          <div class="mk-bus-search">
            <div class="mk-field"><span>From</span><strong>Coimbatore</strong></div>
            <div class="mk-field"><span>To</span><strong>Bengaluru</strong></div>
            <div class="mk-field"><span>Journey Date</span><strong>Sat, 28 Dec</strong></div>
            <div class="mk-field"><span>Passengers</span><strong>2 Seats</strong></div>
            <span class="mk-btn-sm">Search Buses</span>
          </div>
          <div class="mk-bus-grid">
            <div class="mk-bus-list">
              <div class="mk-trip is-selected">
                <div class="mk-trip-top"><strong>A/C Sleeper (2+1)</strong><b>₹890</b></div>
                <div class="mk-trip-route"><span>21:30</span><i></i><small>7h 15m</small><i></i><span>04:45</span></div>
                <div class="mk-trip-foot"><span>14 Seats Left</span><span>Selected</span></div>
              </div>
              <div class="mk-trip">
                <div class="mk-trip-top"><strong>Volvo Multi-Axle</strong><b>₹1,150</b></div>
                <div class="mk-trip-route"><span>22:15</span><i></i><small>6h 45m</small><i></i><span>05:00</span></div>
                <div class="mk-trip-foot"><span>09 Seats Left</span><span>View Seats</span></div>
              </div>
              <div class="mk-trip">
                <div class="mk-trip-top"><strong>Non-A/C Seater</strong><b>₹520</b></div>
                <div class="mk-trip-route"><span>20:00</span><i></i><small>8h 10m</small><i></i><span>04:10</span></div>
                <div class="mk-trip-foot"><span>21 Seats Left</span><span>View Seats</span></div>
              </div>
            </div>
            <div class="mk-seat-card">
              <div class="mk-panel-head"><span>Select Seats · Lower Deck</span><span>2 Selected</span></div>
              <div class="mk-seat-grid">
                <span class="mk-seat"></span><span class="mk-seat is-sold"></span><span class="mk-seat-gap"></span><span class="mk-seat is-sel"></span>
                <span class="mk-seat is-sold"></span><span class="mk-seat"></span><span class="mk-seat-gap"></span><span class="mk-seat is-sel"></span>
                <span class="mk-seat"></span><span class="mk-seat"></span><span class="mk-seat-gap"></span><span class="mk-seat is-sold"></span>
                <span class="mk-seat"></span><span class="mk-seat is-sold"></span><span class="mk-seat-gap"></span><span class="mk-seat"></span>
              </div>
              <div class="mk-seat-legend">
                <span><i class="l-avail"></i>Available</span>
                <span><i class="l-sel"></i>Selected</span>
                <span><i class="l-sold"></i>Booked</span>
              </div>
            </div>
            <div class="mk-summary-card">
              <div class="mk-panel-head"><span>Booking Summary</span><span>Ticket</span></div>
              <div class="mk-sum-line"><span>Seats</span><strong>L3, L4</strong></div>
              <div class="mk-sum-line"><span>Boarding</span><strong>Gandhipuram · 21:30</strong></div>
              <div class="mk-sum-line"><span>Passenger</span><strong>Details Added</strong></div>
              <div class="mk-sum-total"><span>Total Fare</span><strong>₹1,780</strong></div>
              <span class="mk-btn-full">Confirm &amp; Pay</span>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 04 — AI Healthcare Platform */
    "ai-healthcare": () => `
      <div class="mk-stage mk-health">
        <div class="mk-win">
          ${browserTop("health.clar.ai / care-dashboard")}
          <div class="mk-shell">
            <aside class="mk-side is-teal">
              <div class="mk-logo"><i></i><span>CareAI</span></div>
              <div class="mk-nav is-active">Dashboard</div>
              <div class="mk-nav">Patients</div>
              <div class="mk-nav">Appointments</div>
              <div class="mk-nav">Workflows</div>
              <div class="mk-nav">Reports</div>
            </aside>
            <div class="mk-main">
              <div class="mk-head-row">
                <div>
                  <div class="mk-title">Care Operations</div>
                  <div class="mk-sub">Appointments &amp; patient review</div>
                </div>
                <span class="mk-pill-teal">Workflow Active</span>
              </div>
              <div class="mk-health-grid">
                <div class="mk-panel">
                  <div class="mk-panel-head"><span>Upcoming Appointments</span><span>Today</span></div>
                  <div class="mk-list-row"><b>09:30</b><span>Patient Record #214</span><em class="st-ok">Checked In</em></div>
                  <div class="mk-list-row"><b>10:15</b><span>Follow-Up Visit #118</span><em class="st-wait">Waiting</em></div>
                  <div class="mk-list-row"><b>11:00</b><span>Consultation #309</span><em class="st-soft">Scheduled</em></div>
                  <div class="mk-list-row"><b>11:45</b><span>Review Summary #402</span><em class="st-soft">Queued</em></div>
                </div>
                <div class="mk-panel">
                  <div class="mk-panel-head"><span>Workflow Overview</span><span>7 Days</span></div>
                  <svg class="mk-spark" viewBox="0 0 220 82" fill="none" aria-hidden="true">
                    <path d="M6 68 C36 62, 52 30, 88 38 C118 44, 134 16, 168 24 C188 28, 200 12, 214 10" stroke="#0F766E" stroke-width="2.5" stroke-linecap="round"/>
                    <path d="M6 68 C36 62, 52 30, 88 38 C118 44, 134 16, 168 24 C188 28, 200 12, 214 10 L214 78 L6 78 Z" fill="rgba(15,118,110,0.12)"/>
                  </svg>
                  <div class="mk-note-card"><strong>Illustrative Status</strong><span>Review queue synced</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 05 — Flight Booking Web Application */
    "flight-booking": () => `
      <div class="mk-stage mk-flight">
        <div class="mk-win">
          ${browserTop("travel.pyolliv.app / flights / compare")}
          <div class="mk-bus-search">
            <div class="mk-field"><span>From</span><strong>BLR · Bengaluru</strong></div>
            <div class="mk-field"><span>To</span><strong>MAA · Chennai</strong></div>
            <div class="mk-field"><span>Departure</span><strong>Mon, 30 Dec</strong></div>
            <span class="mk-btn-sm">Find Flights</span>
          </div>
          <div class="mk-flight-body">
            <div class="mk-filter-col">
              <div class="mk-q-head">Filters</div>
              <div class="mk-chk is-on">Non-Stop Only</div>
              <div class="mk-chk">Morning (06–12)</div>
              <div class="mk-chk is-on">Refundable Fare</div>
              <div class="mk-chk">Cabin Baggage</div>
            </div>
            <div class="mk-flight-list">
              <div class="mk-fcard is-selected">
                <div class="mk-fhead"><strong>IndiGo · 6E 412</strong><b>₹4,250</b></div>
                <div class="mk-froute"><div><strong>08:10</strong><span>BLR</span></div><div class="mk-arc"><span>1h 05m · Non-stop</span><i></i></div><div><strong>09:15</strong><span>MAA</span></div></div>
                <div class="mk-ffoot"><span>Standard Fare</span><span class="mk-tag-sm">Select</span></div>
              </div>
              <div class="mk-fcard">
                <div class="mk-fhead"><strong>Air India · AI 540</strong><b>₹4,890</b></div>
                <div class="mk-froute"><div><strong>11:25</strong><span>BLR</span></div><div class="mk-arc"><span>1h 10m · Non-stop</span><i></i></div><div><strong>12:35</strong><span>MAA</span></div></div>
                <div class="mk-ffoot"><span>Flexi Fare</span><span class="mk-tag-sm">Compare</span></div>
              </div>
              <div class="mk-fcard">
                <div class="mk-fhead"><strong>Akasa Air · QP 130</strong><b>₹3,990</b></div>
                <div class="mk-froute"><div><strong>17:40</strong><span>BLR</span></div><div class="mk-arc"><span>1h 05m · Non-stop</span><i></i></div><div><strong>18:45</strong><span>MAA</span></div></div>
                <div class="mk-ffoot"><span>Saver Fare</span><span class="mk-tag-sm">Compare</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 06 — Booking Control (PMS Module — Panoramic) */
    "booking-control": () => `
      <div class="mk-stage mk-ctrl">
        <div class="mk-win">
          ${browserTop("pms.pyolliv.app / booking-control / BK-2048")}
          <div class="mk-ctrl-head">
            <div>
              <div class="mk-title">Booking #BK-2048 · Multi-Room Control</div>
              <div class="mk-sub">5 Rooms · Deluxe &amp; Suite reservation</div>
            </div>
            <div class="mk-status-pills">
              <span class="cp c-green">2 In-House</span>
              <span class="cp c-amber">1 Pending</span>
              <span class="cp c-slate">2 Checked-Out</span>
            </div>
          </div>
          <div class="mk-ctrl-grid">
            <div class="mk-panel">
              <div class="mk-panel-head"><span>Room-Level Assignment &amp; Cancellation</span><span>3 Deluxe · Cancel 1</span></div>
              <div class="mk-tbl-row is-head"><span>Room</span><span>Type</span><span>State</span><span>Action</span></div>
              <div class="mk-tbl-row"><b>102</b><span>Deluxe</span><em class="st-ok">In-House</em><span class="mk-act-muted">Unassign First</span></div>
              <div class="mk-tbl-row"><b>104</b><span>Deluxe</span><em class="st-ok">In-House</em><span class="mk-act-muted">Unassign First</span></div>
              <div class="mk-tbl-row is-hl"><b>Unassigned</b><span>Deluxe</span><em class="st-wait">Pending</em><span class="mk-act-btn">Cancel Room</span></div>
              <div class="mk-tbl-row"><b>201</b><span>Suite</span><em class="st-soft">Checked-Out</em><span class="mk-act-muted">Closed</span></div>
              <div class="mk-dep-warn">Dependency: An assigned room cannot be cancelled until it is unassigned.</div>
            </div>
            <div class="mk-panel">
              <div class="mk-panel-head"><span>Payment &amp; Folio Breakdown</span><span>OTA Transparent</span></div>
              <div class="mk-folio-grid">
                <div class="mk-fcell"><span>Total Amount</span><strong>₹18,000</strong></div>
                <div class="mk-fcell"><span>Collected</span><strong>₹12,000</strong></div>
                <div class="mk-fcell"><span>Pending Due</span><strong>₹4,500</strong></div>
                <div class="mk-fcell"><span>Complimentary</span><strong>₹1,500</strong></div>
              </div>
              <div class="mk-ota-bar">
                <span>Total − OTA Payable = OTA Deduction</span>
              </div>
              <div class="mk-dayend-mini">
                <span class="is-done">Pending</span>→<span class="is-done">Release</span>→<span class="is-cur">Rooms</span>→<span>Folios</span>→<span>Nightly</span>→<span>Closure</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 07 — HR Management System */
    "hr-management": () => `
      <div class="mk-stage mk-hr">
        <div class="mk-win">
          ${browserTop("hr.pyolliv.app / employees")}
          <div class="mk-shell">
            <aside class="mk-side is-indigo">
              <div class="mk-logo"><i></i><span>HRMS</span></div>
              <div class="mk-nav is-active">Dashboard</div>
              <div class="mk-nav">Employees</div>
              <div class="mk-nav">Attendance</div>
              <div class="mk-nav">Leave</div>
              <div class="mk-nav">Analytics</div>
            </aside>
            <div class="mk-main">
              <div class="mk-head-row">
                <div>
                  <div class="mk-title">People &amp; Attendance</div>
                  <div class="mk-sub">Employee profiles &amp; leave overview</div>
                </div>
                <span class="mk-btn-sm">+ Add Employee</span>
              </div>
              <div class="mk-kpis">
                <div class="mk-kpi"><span>Employees</span><strong>124</strong></div>
                <div class="mk-kpi"><span>Present</span><strong>112</strong></div>
                <div class="mk-kpi"><span>On Leave</span><strong>07</strong></div>
                <div class="mk-kpi"><span>Requests</span><strong>05</strong></div>
              </div>
              <div class="mk-panel">
                <div class="mk-panel-head"><span>Employee Directory</span><span>Active</span></div>
                <div class="mk-list-row"><b>PS</b><span>Priya S. · Product</span><em class="st-ok">Present</em></div>
                <div class="mk-list-row"><b>AK</b><span>Arun K. · Engineering</span><em class="st-ok">Remote</em></div>
                <div class="mk-list-row"><b>MD</b><span>Meena D. · Operations</span><em class="st-wait">On Leave</em></div>
                <div class="mk-list-row"><b>VR</b><span>Vikram R. · Design</span><em class="st-ok">Present</em></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 08 — Admin Panel & Corporate Management */
    "admin-corporate": () => `
      <div class="mk-stage mk-admin">
        <div class="mk-win">
          ${browserTop("admin.pyolliv.app / corporate-accounts")}
          <div class="mk-shell">
            <aside class="mk-side is-darkside">
              <div class="mk-logo"><i></i><span>Admin</span></div>
              <div class="mk-nav">Overview</div>
              <div class="mk-nav is-active">Corporates</div>
              <div class="mk-nav">Users &amp; Roles</div>
              <div class="mk-nav">Permissions</div>
              <div class="mk-nav">Audit Logs</div>
              <div class="mk-nav">Settings</div>
            </aside>
            <div class="mk-main">
              <div class="mk-head-row">
                <div>
                  <div class="mk-title">Corporate Accounts</div>
                  <div class="mk-sub">User management &amp; permissions</div>
                </div>
                <span class="mk-btn-sm">+ Create Account</span>
              </div>
              <div class="mk-panel">
                <div class="mk-panel-head"><span>Managed Accounts</span><span>Status</span></div>
                <div class="mk-tbl-row is-head"><span>Account</span><span>Role Group</span><span>Users</span><span>Status</span></div>
                <div class="mk-tbl-row"><b>Apex Travels</b><span>Partner</span><span>18</span><em class="st-ok">Active</em></div>
                <div class="mk-tbl-row"><b>Metro Corp</b><span>Corporate</span><span>42</span><em class="st-ok">Active</em></div>
                <div class="mk-tbl-row"><b>Horizon Ltd</b><span>Enterprise</span><span>09</span><em class="st-wait">Pending</em></div>
              </div>
              <div class="mk-perm-row">
                <span><strong>Admin</strong> · Full Access <i class="mk-toggle is-on"></i></span>
                <span><strong>Manager</strong> · Edit Flows <i class="mk-toggle is-on"></i></span>
                <span><strong>Viewer</strong> · Read Only <i class="mk-toggle"></i></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  };

  window.renderProjectMockup = function (key) {
    const fn = MOCKUPS[key] || MOCKUPS.pms;
    return fn();
  };

  // Clean stylized mini-cards exclusively for the 3D helical Hero carousel
  window.renderHelixCard = function (project) {
    return `
      <div class="helix-ui-card hx-${project.mockupType}">
        <div class="hx-top"><span>${project.index} · ${project.company.split(" ")[0]}</span><i class="hx-dot"></i></div>
        <div class="hx-bars">
          <i class="hi w-80"></i>
          <i class="w-92"></i>
          <i class="w-60"></i>
          <div class="hx-grid-mini"><b></b><b></b></div>
          <i class="w-45"></i>
        </div>
        <div class="hx-name">${project.title}</div>
      </div>
    `;
  };
})();
