(function () {
  "use strict";

  const STORAGE_KEY = "impactifly-donation-system-v1";
  const viewTitles = {
    dashboard: "Dashboard",
    donate: "Donation Desk",
    campaigns: "Campaigns",
    donors: "Donors",
    reports: "Reports",
    admin: "Admin Review"
  };

  const seedState = {
    campaigns: [
      {
        id: "cmp-water",
        title: "Clean Water Wells",
        category: "Health",
        target: 45000,
        raised: 31820,
        location: "Rural Arizona",
        status: "Active",
        endDate: "2026-09-30",
        impact: "12 wells funded",
        art: "water"
      },
      {
        id: "cmp-meals",
        title: "Weekend Meals Fund",
        category: "Food",
        target: 28000,
        raised: 22490,
        location: "Chicago, IL",
        status: "Active",
        endDate: "2026-08-18",
        impact: "8,920 meals packed",
        art: "meals"
      },
      {
        id: "cmp-learning",
        title: "After School Learning",
        category: "Education",
        target: 36000,
        raised: 17460,
        location: "Atlanta, GA",
        status: "Active",
        endDate: "2026-11-05",
        impact: "340 students enrolled",
        art: "learning"
      },
      {
        id: "cmp-clinic",
        title: "Mobile Health Clinic",
        category: "Medical",
        target: 52000,
        raised: 38900,
        location: "Central Valley, CA",
        status: "Paused",
        endDate: "2026-10-14",
        impact: "1,540 visits covered",
        art: "health"
      }
    ],
    donors: [
      { id: "don-ada", name: "Ada Martin", email: "ada.martin@example.com", total: 1475, gifts: 5, segment: "Major", recurring: true, lastGift: "2026-07-12T10:24:00.000Z" },
      { id: "don-jon", name: "Jon Bell", email: "jon.bell@example.com", total: 560, gifts: 3, segment: "Repeat", recurring: false, lastGift: "2026-07-08T16:10:00.000Z" },
      { id: "don-mira", name: "Mira Patel", email: "mira.patel@example.com", total: 940, gifts: 4, segment: "Sustainer", recurring: true, lastGift: "2026-07-13T13:40:00.000Z" },
      { id: "don-liam", name: "Liam Woods", email: "liam.woods@example.com", total: 120, gifts: 1, segment: "New", recurring: false, lastGift: "2026-07-02T09:15:00.000Z" }
    ],
    donations: [
      { id: "DON-9001", donorId: "don-ada", campaignId: "cmp-water", amount: 500, frequency: "Monthly", method: "Card", date: "2026-07-12T10:24:00.000Z", note: "Matching gift eligible" },
      { id: "DON-9002", donorId: "don-mira", campaignId: "cmp-meals", amount: 250, frequency: "Monthly", method: "Bank", date: "2026-07-13T13:40:00.000Z", note: "" },
      { id: "DON-9003", donorId: "don-jon", campaignId: "cmp-learning", amount: 160, frequency: "One-time", method: "Card", date: "2026-07-08T16:10:00.000Z", note: "" },
      { id: "DON-9004", donorId: "don-liam", campaignId: "cmp-clinic", amount: 120, frequency: "One-time", method: "Wallet", date: "2026-07-02T09:15:00.000Z", note: "In memory of Grace" },
      { id: "DON-8998", donorId: "don-ada", campaignId: "cmp-meals", amount: 350, frequency: "Monthly", method: "Card", date: "2026-06-16T11:05:00.000Z", note: "" },
      { id: "DON-8991", donorId: "don-mira", campaignId: "cmp-water", amount: 300, frequency: "Monthly", method: "Bank", date: "2026-05-21T12:45:00.000Z", note: "" },
      { id: "DON-8982", donorId: "don-jon", campaignId: "cmp-clinic", amount: 240, frequency: "One-time", method: "Card", date: "2026-04-18T15:30:00.000Z", note: "" }
    ],
    payouts: [
      { id: "PAY-1742", campaignId: "cmp-meals", amount: 6800, vendor: "City Food Bank", status: "Pending", requested: "2026-07-14" },
      { id: "PAY-1743", campaignId: "cmp-water", amount: 12500, vendor: "AquaBuild Cooperative", status: "Pending", requested: "2026-07-13" },
      { id: "PAY-1737", campaignId: "cmp-learning", amount: 4200, vendor: "Tutor Network", status: "Approved", requested: "2026-07-09" }
    ],
    lastReceipt: null
  };

  const root = document.getElementById("view-root");
  const titleNode = document.getElementById("page-title");
  const toastRegion = document.getElementById("toast-region");
  const targetNode = document.getElementById("sidebar-target");
  const progressNode = document.getElementById("sidebar-progress");
  const progressLabelNode = document.getElementById("sidebar-progress-label");

  let state = loadState();
  let activeView = readHashView();
  let donorSearch = "";
  let donorSegment = "All";

  function loadState() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return structuredClone(seedState);
      const parsed = JSON.parse(stored);
      return {
        campaigns: parsed.campaigns || structuredClone(seedState.campaigns),
        donors: parsed.donors || structuredClone(seedState.donors),
        donations: parsed.donations || structuredClone(seedState.donations),
        payouts: parsed.payouts || structuredClone(seedState.payouts),
        lastReceipt: parsed.lastReceipt || null
      };
    } catch (error) {
      return structuredClone(seedState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      showToast("Changes are live for this session.");
    }
  }

  function structuredClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function readHashView() {
    const hash = window.location.hash.replace("#", "");
    return viewTitles[hash] ? hash : "dashboard";
  }

  function money(value) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(Number(value) || 0);
  }

  function dateShort(value) {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    }).format(parseDate(value));
  }

  function parseDate(value) {
    const text = String(value);
    if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
      const [year, month, day] = text.split("-").map(Number);
      return new Date(year, month - 1, day);
    }
    return new Date(value);
  }

  function safe(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function percent(value, total) {
    if (!total) return 0;
    return Math.min(100, Math.round((value / total) * 100));
  }

  function getStats() {
    const totalRaised = state.campaigns.reduce((sum, campaign) => sum + Number(campaign.raised), 0);
    const totalTarget = state.campaigns.reduce((sum, campaign) => sum + Number(campaign.target), 0);
    const recurring = state.donors.filter((donor) => donor.recurring).length;
    const pending = state.payouts.filter((payout) => payout.status === "Pending").reduce((sum, payout) => sum + payout.amount, 0);
    const activeCampaigns = state.campaigns.filter((campaign) => campaign.status === "Active").length;
    return { totalRaised, totalTarget, recurring, pending, activeCampaigns };
  }

  function getCampaign(id) {
    return state.campaigns.find((campaign) => campaign.id === id);
  }

  function getDonor(id) {
    return state.donors.find((donor) => donor.id === id);
  }

  function render(options = {}) {
    document.querySelectorAll("[data-view-link]").forEach((item) => {
      item.classList.toggle("is-active", item.dataset.viewLink === activeView);
    });
    titleNode.textContent = viewTitles[activeView];
    updateSidebarProgress();

    const renderer = {
      dashboard: renderDashboard,
      donate: renderDonate,
      campaigns: renderCampaigns,
      donors: renderDonors,
      reports: renderReports,
      admin: renderAdmin
    }[activeView];

    root.innerHTML = renderer();
    wireViewEvents();
    if (!options.keepFocus) {
      root.focus({ preventScroll: true });
    }
  }

  function updateSidebarProgress() {
    const stats = getStats();
    const funded = percent(stats.totalRaised, stats.totalTarget);
    targetNode.textContent = money(stats.totalTarget);
    progressNode.style.width = `${funded}%`;
    progressLabelNode.textContent = `${funded}% funded`;
  }

  function renderDashboard() {
    const stats = getStats();
    const recentDonations = [...state.donations]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 6);
    const activeCampaigns = state.campaigns
      .filter((campaign) => campaign.status === "Active")
      .sort((a, b) => percent(b.raised, b.target) - percent(a.raised, a.target))
      .slice(0, 3);

    return `
      <div class="section-stack">
        <section class="stats-grid" aria-label="Giving summary">
          ${statCard("Total raised", money(stats.totalRaised), `${percent(stats.totalRaised, stats.totalTarget)}% of active portfolio`)}
          ${statCard("Active campaigns", stats.activeCampaigns, `${state.campaigns.length} total campaigns`)}
          ${statCard("Recurring donors", stats.recurring, `${state.donors.length} donor records`)}
          ${statCard("Pending release", money(stats.pending), `${state.payouts.filter((payout) => payout.status === "Pending").length} approvals`)}
        </section>

        <section class="dashboard-grid">
          <div class="section-stack">
            <section class="panel">
              <div class="panel-header">
                <div>
                  <h2>Campaign Health</h2>
                  <p>${activeCampaigns.length} campaigns closest to target</p>
                </div>
                <button class="secondary-button" type="button" data-view-link="campaigns">View all</button>
              </div>
              <div class="campaign-grid">
                ${activeCampaigns.map(campaignCard).join("")}
              </div>
            </section>

            <section class="panel">
              <div class="panel-header">
                <div>
                  <h2>Recent Gifts</h2>
                  <p>Latest recorded donor activity</p>
                </div>
                <button class="secondary-button" type="button" data-view-link="donate">Add gift</button>
              </div>
              ${donationTable(recentDonations)}
            </section>
          </div>

          <aside class="section-stack">
            <section class="panel">
              <div class="panel-header">
                <div>
                  <h2>Release Queue</h2>
                  <p>Fund disbursements awaiting review</p>
                </div>
              </div>
              ${payoutList(state.payouts.slice(0, 3))}
            </section>

            <section class="panel">
              <div class="panel-header">
                <div>
                  <h2>Donor Mix</h2>
                  <p>Segments by giving pattern</p>
                </div>
              </div>
              ${segmentList()}
            </section>
          </aside>
        </section>
      </div>
    `;
  }

  function statCard(label, value, detail) {
    return `
      <article class="stat-card">
        <p class="label">${safe(label)}</p>
        <strong>${safe(value)}</strong>
        <span>${safe(detail)}</span>
      </article>
    `;
  }

  function campaignCard(campaign) {
    const funded = percent(campaign.raised, campaign.target);
    const badgeClass = campaign.status === "Active" ? "success" : "warning";
    return `
      <article class="campaign-card">
        <div class="campaign-art art-${safe(campaign.art)}" aria-hidden="true"></div>
        <div class="campaign-card-body">
          <div>
            <span class="badge ${badgeClass}">${safe(campaign.status)}</span>
            <h3>${safe(campaign.title)}</h3>
            <div class="campaign-meta">
              <span>${safe(campaign.category)}</span>
              <span>${safe(campaign.location)}</span>
            </div>
          </div>
          <div>
            <div class="progress-copy">
              <strong>${money(campaign.raised)}</strong>
              <span>${funded}%</span>
            </div>
            <div class="progress-track" aria-label="${safe(campaign.title)} funding progress">
              <span style="width: ${funded}%"></span>
            </div>
          </div>
          <div class="progress-copy">
            <span>${safe(campaign.impact)}</span>
            <span>Goal ${money(campaign.target)}</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderDonate() {
    const campaignOptions = state.campaigns
      .filter((campaign) => campaign.status === "Active")
      .map((campaign) => `<option value="${safe(campaign.id)}">${safe(campaign.title)} - ${money(campaign.target - campaign.raised)} remaining</option>`)
      .join("");

    const receipt = state.lastReceipt ? renderReceipt(state.lastReceipt) : `
      <section class="empty-state">
        <div>
          <h2 class="compact-title">No receipt selected</h2>
          <p>Completed gifts appear here.</p>
        </div>
      </section>
    `;

    return `
      <div class="split-layout">
        <section class="panel form-section">
          <div class="panel-header">
            <div>
              <h2>Record Donation</h2>
              <p>Campaign, donor, payment, and receipt data</p>
            </div>
          </div>
          <form id="donation-form" class="form-section">
            <div class="form-grid">
              <div class="form-field full">
                <label for="campaignId">Campaign</label>
                <select id="campaignId" name="campaignId" required>${campaignOptions}</select>
              </div>
              <div class="form-field">
                <label for="donorName">Donor name</label>
                <input id="donorName" name="donorName" autocomplete="name" required />
              </div>
              <div class="form-field">
                <label for="donorEmail">Donor email</label>
                <input id="donorEmail" name="donorEmail" type="email" autocomplete="email" required />
              </div>
              <div class="form-field">
                <label for="amount">Amount</label>
                <input id="amount" name="amount" type="number" min="1" step="1" value="100" required />
              </div>
              <div class="form-field">
                <label for="frequency">Frequency</label>
                <select id="frequency" name="frequency">
                  <option>One-time</option>
                  <option>Monthly</option>
                  <option>Quarterly</option>
                </select>
              </div>
              <div class="form-field">
                <label for="method">Payment method</label>
                <select id="method" name="method">
                  <option>Card</option>
                  <option>Bank</option>
                  <option>Wallet</option>
                  <option>Check</option>
                </select>
              </div>
              <div class="form-field">
                <label for="matching">Employer match</label>
                <select id="matching" name="matching">
                  <option>No</option>
                  <option>Yes</option>
                </select>
              </div>
              <div class="form-field full">
                <label for="note">Note</label>
                <textarea id="note" name="note" maxlength="180"></textarea>
              </div>
            </div>
            <div class="chip-row" aria-label="Donation amounts">
              ${[25, 50, 100, 250, 500].map((amount) => `<button class="amount-chip" type="button" data-amount="${amount}">${money(amount)}</button>`).join("")}
            </div>
            <div class="button-row">
              <button class="primary-button" type="submit">Complete donation</button>
              <button class="ghost-button" type="reset">Clear</button>
            </div>
          </form>
        </section>

        <aside class="section-stack">
          ${receipt}
          <section class="panel">
            <div class="panel-header">
              <div>
                <h2>Active Campaigns</h2>
                <p>Open giving destinations</p>
              </div>
            </div>
            <div class="category-list">
              ${state.campaigns.filter((campaign) => campaign.status === "Active").map(compactCampaignRow).join("")}
            </div>
          </section>
        </aside>
      </div>
    `;
  }

  function renderReceipt(receipt) {
    return `
      <section class="receipt">
        <span class="badge success">Receipt ready</span>
        <h2 class="compact-title">${safe(receipt.id)}</h2>
        <dl>
          <div><dt>Donor</dt><dd>${safe(receipt.donorName)}</dd></div>
          <div><dt>Campaign</dt><dd>${safe(receipt.campaignTitle)}</dd></div>
          <div><dt>Amount</dt><dd>${money(receipt.amount)}</dd></div>
          <div><dt>Frequency</dt><dd>${safe(receipt.frequency)}</dd></div>
          <div><dt>Date</dt><dd>${dateShort(receipt.date)}</dd></div>
        </dl>
      </section>
    `;
  }

  function compactCampaignRow(campaign) {
    const funded = percent(campaign.raised, campaign.target);
    return `
      <div class="category-row">
        <strong>${safe(campaign.title)}</strong>
        <span>${funded}%</span>
        <div class="category-meter" aria-hidden="true"><i style="width: ${funded}%"></i></div>
      </div>
    `;
  }

  function renderCampaigns() {
    return `
      <div class="section-stack">
        <section class="panel">
          <div class="panel-header">
            <div>
              <h2>Add Campaign</h2>
              <p>Funding goal, category, deadline, and location</p>
            </div>
          </div>
          <form id="campaign-form" class="form-section">
            <div class="form-grid three">
              <div class="form-field">
                <label for="campaignTitle">Campaign title</label>
                <input id="campaignTitle" name="title" required />
              </div>
              <div class="form-field">
                <label for="campaignCategory">Category</label>
                <select id="campaignCategory" name="category">
                  <option>Education</option>
                  <option>Food</option>
                  <option>Health</option>
                  <option>Medical</option>
                  <option>Housing</option>
                </select>
              </div>
              <div class="form-field">
                <label for="campaignTarget">Target</label>
                <input id="campaignTarget" name="target" type="number" min="500" step="100" value="10000" required />
              </div>
              <div class="form-field">
                <label for="campaignLocation">Location</label>
                <input id="campaignLocation" name="location" required />
              </div>
              <div class="form-field">
                <label for="campaignEnd">End date</label>
                <input id="campaignEnd" name="endDate" type="date" required />
              </div>
              <div class="form-field">
                <label for="campaignImpact">Impact label</label>
                <input id="campaignImpact" name="impact" placeholder="Example: 500 kits delivered" required />
              </div>
            </div>
            <button class="primary-button" type="submit">Create campaign</button>
          </form>
        </section>

        <section class="panel">
          <div class="panel-header">
            <div>
              <h2>Campaign Portfolio</h2>
              <p>${state.campaigns.length} funding programs</p>
            </div>
          </div>
          <div class="campaign-grid">
            ${state.campaigns.map((campaign) => `
              <article class="campaign-card">
                <div class="campaign-art art-${safe(campaign.art)}" aria-hidden="true"></div>
                <div class="campaign-card-body">
                  <div>
                    <span class="badge ${campaign.status === "Active" ? "success" : "warning"}">${safe(campaign.status)}</span>
                    <h3>${safe(campaign.title)}</h3>
                    <div class="campaign-meta">
                      <span>${safe(campaign.category)}</span>
                      <span>Ends ${dateShort(campaign.endDate)}</span>
                    </div>
                  </div>
                  <div>
                    <div class="progress-copy">
                      <strong>${money(campaign.raised)}</strong>
                      <span>${money(campaign.target)}</span>
                    </div>
                    <div class="progress-track" aria-label="${safe(campaign.title)} progress">
                      <span style="width: ${percent(campaign.raised, campaign.target)}%"></span>
                    </div>
                  </div>
                  <div class="button-row">
                    <button class="secondary-button" type="button" data-status-id="${safe(campaign.id)}">
                      ${campaign.status === "Active" ? "Pause" : "Activate"}
                    </button>
                    <button class="ghost-button" type="button" data-view-link="donate">Add gift</button>
                  </div>
                </div>
              </article>
            `).join("")}
          </div>
        </section>
      </div>
    `;
  }

  function renderDonors() {
    const donors = state.donors
      .filter((donor) => {
        const query = donorSearch.trim().toLowerCase();
        const matchesSearch = !query || donor.name.toLowerCase().includes(query) || donor.email.toLowerCase().includes(query);
        const matchesSegment = donorSegment === "All" || donor.segment === donorSegment;
        return matchesSearch && matchesSegment;
      })
      .sort((a, b) => b.total - a.total);

    return `
      <div class="section-stack">
        <section class="panel">
          <div class="panel-header">
            <div>
              <h2>Donor Directory</h2>
              <p>${donors.length} matching records</p>
            </div>
          </div>
          <div class="toolbar">
            <div class="form-field">
              <label class="sr-only" for="donorSearch">Search donors</label>
              <input id="donorSearch" value="${safe(donorSearch)}" placeholder="Search donors" />
            </div>
            <div class="form-field">
              <label class="sr-only" for="donorSegment">Segment</label>
              <select id="donorSegment">
                ${["All", "Major", "Sustainer", "Repeat", "New"].map((segment) => `<option ${segment === donorSegment ? "selected" : ""}>${segment}</option>`).join("")}
              </select>
            </div>
            <button class="primary-button" type="button" data-view-link="donate">Record gift</button>
          </div>
        </section>

        <section class="panel">
          ${donors.length ? donorTable(donors) : emptyState("No donor records", "Adjust the filters or record a new gift.")}
        </section>
      </div>
    `;
  }

  function donorTable(donors) {
    return `
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>Donor</th>
              <th>Segment</th>
              <th>Gifts</th>
              <th>Total</th>
              <th>Last gift</th>
            </tr>
          </thead>
          <tbody>
            ${donors.map((donor) => `
              <tr>
                <td>
                  <div class="donor-name">
                    <span class="avatar">${safe(donor.name.slice(0, 1).toUpperCase())}</span>
                    <span><strong>${safe(donor.name)}</strong><br><small>${safe(donor.email)}</small></span>
                  </div>
                </td>
                <td><span class="badge">${safe(donor.segment)}</span></td>
                <td>${safe(donor.gifts)}</td>
                <td><strong>${money(donor.total)}</strong></td>
                <td>${dateShort(donor.lastGift)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderReports() {
    const monthly = monthlyDonations();
    const maxMonth = Math.max(...monthly.map((item) => item.total), 1);
    const categories = categoryTotals();
    const total = categories.reduce((sum, item) => sum + item.total, 0) || 1;

    return `
      <div class="chart-grid">
        <section class="panel">
          <div class="panel-header">
            <div>
              <h2>Giving Trend</h2>
              <p>Recorded gifts by month</p>
            </div>
          </div>
          <div class="bar-chart" aria-label="Monthly donation totals">
            ${monthly.map((item) => `
              <div class="bar-item">
                <span class="bar" style="height: ${Math.max(8, Math.round((item.total / maxMonth) * 170))}px"></span>
                <strong>${money(item.total)}</strong>
                <span>${safe(item.label)}</span>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="panel">
          <div class="panel-header">
            <div>
              <h2>Raised by Category</h2>
              <p>Campaign portfolio distribution</p>
            </div>
          </div>
          <div class="category-list">
            ${categories.map((item) => `
              <div class="category-row">
                <strong>${safe(item.category)}</strong>
                <span>${money(item.total)}</span>
                <div class="category-meter" aria-hidden="true"><i style="width: ${percent(item.total, total)}%"></i></div>
              </div>
            `).join("")}
          </div>
        </section>
      </div>
    `;
  }

  function monthlyDonations() {
    const months = ["Feb", "Mar", "Apr", "May", "Jun", "Jul"];
    const values = months.map((label, index) => ({
      label,
      key: `2026-${String(index + 2).padStart(2, "0")}`,
      total: 0
    }));

    state.donations.forEach((donation) => {
      const key = donation.date.slice(0, 7);
      const bucket = values.find((item) => item.key === key);
      if (bucket) bucket.total += donation.amount;
    });

    return values;
  }

  function categoryTotals() {
    const totals = new Map();
    state.campaigns.forEach((campaign) => {
      totals.set(campaign.category, (totals.get(campaign.category) || 0) + campaign.raised);
    });
    return [...totals.entries()]
      .map(([category, total]) => ({ category, total }))
      .sort((a, b) => b.total - a.total);
  }

  function renderAdmin() {
    return `
      <div class="section-stack">
        <section class="panel">
          <div class="panel-header">
            <div>
              <h2>Fund Release Review</h2>
              <p>${state.payouts.filter((payout) => payout.status === "Pending").length} pending approvals</p>
            </div>
          </div>
          ${payoutTable()}
        </section>

        <section class="panel">
          <div class="panel-header">
            <div>
              <h2>Audit Snapshot</h2>
              <p>Current campaign controls</p>
            </div>
          </div>
          <div class="stats-grid">
            ${statCard("Paused campaigns", state.campaigns.filter((campaign) => campaign.status === "Paused").length, "Review before accepting gifts")}
            ${statCard("Average gift", money(averageGift()), `${state.donations.length} recorded gifts`)}
            ${statCard("Match flagged", matchingCount(), "Employer match notes")}
            ${statCard("Receipts", state.donations.length, "Generated donation IDs")}
          </div>
        </section>
      </div>
    `;
  }

  function payoutTable() {
    return `
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>Request</th>
              <th>Campaign</th>
              <th>Vendor</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${state.payouts.map((payout) => {
              const campaign = getCampaign(payout.campaignId);
              return `
                <tr>
                  <td>${safe(payout.id)}<br><small>${dateShort(payout.requested)}</small></td>
                  <td>${safe(campaign ? campaign.title : "Unknown")}</td>
                  <td>${safe(payout.vendor)}</td>
                  <td><strong>${money(payout.amount)}</strong></td>
                  <td><span class="badge ${payout.status === "Approved" ? "success" : "warning"}">${safe(payout.status)}</span></td>
                  <td>
                    <button class="secondary-button" type="button" data-approve-payout="${safe(payout.id)}" ${payout.status === "Approved" ? "disabled" : ""}>Approve</button>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function payoutList(payouts) {
    if (!payouts.length) return emptyState("No requests", "All fund releases are clear.");
    return `
      <div class="category-list">
        ${payouts.map((payout) => {
          const campaign = getCampaign(payout.campaignId);
          return `
            <div class="category-row">
              <strong>${safe(payout.vendor)}</strong>
              <span>${money(payout.amount)}</span>
              <span>${safe(campaign ? campaign.title : "Unknown")}</span>
              <span><span class="badge ${payout.status === "Approved" ? "success" : "warning"}">${safe(payout.status)}</span></span>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function donationTable(donations) {
    if (!donations.length) return emptyState("No donations", "New gifts will appear here.");
    return `
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>Donation</th>
              <th>Donor</th>
              <th>Campaign</th>
              <th>Frequency</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            ${donations.map((donation) => {
              const donor = getDonor(donation.donorId);
              const campaign = getCampaign(donation.campaignId);
              return `
                <tr>
                  <td>${safe(donation.id)}<br><small>${dateShort(donation.date)}</small></td>
                  <td>${safe(donor ? donor.name : "Unknown")}</td>
                  <td>${safe(campaign ? campaign.title : "Unknown")}</td>
                  <td>${safe(donation.frequency)}</td>
                  <td><strong>${money(donation.amount)}</strong></td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function segmentList() {
    const segments = ["Major", "Sustainer", "Repeat", "New"];
    const total = state.donors.length || 1;
    return `
      <div class="category-list">
        ${segments.map((segment) => {
          const count = state.donors.filter((donor) => donor.segment === segment).length;
          return `
            <div class="category-row">
              <strong>${safe(segment)}</strong>
              <span>${count}</span>
              <div class="category-meter" aria-hidden="true"><i style="width: ${percent(count, total)}%"></i></div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function emptyState(title, body) {
    return `
      <div class="empty-state">
        <div>
          <h2 class="compact-title">${safe(title)}</h2>
          <p>${safe(body)}</p>
        </div>
      </div>
    `;
  }

  function averageGift() {
    if (!state.donations.length) return 0;
    return state.donations.reduce((sum, donation) => sum + donation.amount, 0) / state.donations.length;
  }

  function matchingCount() {
    return state.donations.filter((donation) => donation.note && donation.note.toLowerCase().includes("match")).length;
  }

  function wireViewEvents() {
    const donationForm = document.getElementById("donation-form");
    if (donationForm) donationForm.addEventListener("submit", handleDonationSubmit);

    document.querySelectorAll("[data-amount]").forEach((button) => {
      button.addEventListener("click", () => {
        const amountInput = document.getElementById("amount");
        amountInput.value = button.dataset.amount;
        document.querySelectorAll("[data-amount]").forEach((item) => item.classList.remove("is-selected"));
        button.classList.add("is-selected");
      });
    });

    const campaignForm = document.getElementById("campaign-form");
    if (campaignForm) campaignForm.addEventListener("submit", handleCampaignSubmit);

    const donorSearchInput = document.getElementById("donorSearch");
    if (donorSearchInput) {
      donorSearchInput.addEventListener("input", (event) => {
        donorSearch = event.target.value;
        render({ keepFocus: true });
        const nextInput = document.getElementById("donorSearch");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
        }
      });
    }

    const donorSegmentInput = document.getElementById("donorSegment");
    if (donorSegmentInput) {
      donorSegmentInput.addEventListener("change", (event) => {
        donorSegment = event.target.value;
        render();
      });
    }

    document.querySelectorAll("[data-status-id]").forEach((button) => {
      button.addEventListener("click", () => {
        const campaign = getCampaign(button.dataset.statusId);
        if (!campaign) return;
        campaign.status = campaign.status === "Active" ? "Paused" : "Active";
        saveState();
        render();
        showToast(`${campaign.title} is now ${campaign.status.toLowerCase()}.`);
      });
    });

    document.querySelectorAll("[data-approve-payout]").forEach((button) => {
      button.addEventListener("click", () => {
        const payout = state.payouts.find((item) => item.id === button.dataset.approvePayout);
        if (!payout) return;
        payout.status = "Approved";
        saveState();
        render();
        showToast(`${payout.id} approved.`);
      });
    });
  }

  function handleDonationSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const amount = Number(form.get("amount"));
    const campaign = getCampaign(form.get("campaignId"));
    const donorName = String(form.get("donorName")).trim();
    const donorEmail = String(form.get("donorEmail")).trim().toLowerCase();

    if (!campaign || campaign.status !== "Active") {
      showToast("Choose an active campaign.");
      return;
    }

    if (!donorName || !donorEmail || !amount || amount < 1) {
      showToast("Complete the required donation fields.");
      return;
    }

    let donor = state.donors.find((item) => item.email.toLowerCase() === donorEmail);
    if (!donor) {
      donor = {
        id: `don-${Date.now().toString(36)}`,
        name: donorName,
        email: donorEmail,
        total: 0,
        gifts: 0,
        segment: "New",
        recurring: false,
        lastGift: new Date().toISOString()
      };
      state.donors.push(donor);
    }

    const now = new Date().toISOString();
    const frequency = String(form.get("frequency"));
    const donation = {
      id: `DON-${Date.now().toString(36).toUpperCase()}`,
      donorId: donor.id,
      campaignId: campaign.id,
      amount,
      frequency,
      method: String(form.get("method")),
      date: now,
      note: buildDonationNote(form)
    };

    state.donations.push(donation);
    campaign.raised += amount;
    donor.name = donorName;
    donor.total += amount;
    donor.gifts += 1;
    donor.lastGift = now;
    donor.recurring = donor.recurring || frequency !== "One-time";
    donor.segment = donor.recurring ? "Sustainer" : donor.total >= 1000 ? "Major" : donor.gifts > 1 ? "Repeat" : "New";

    state.lastReceipt = {
      id: donation.id,
      donorName: donor.name,
      campaignTitle: campaign.title,
      amount,
      frequency,
      date: now
    };

    saveState();
    activeView = "donate";
    window.location.hash = activeView;
    render();
    showToast("Donation recorded and receipt generated.");
  }

  function buildDonationNote(form) {
    const note = String(form.get("note") || "").trim();
    const matching = form.get("matching") === "Yes" ? "Employer match requested" : "";
    return [note, matching].filter(Boolean).join(" | ");
  }

  function handleCampaignSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const category = String(form.get("category"));
    const artMap = {
      Education: "learning",
      Food: "meals",
      Health: "water",
      Medical: "health",
      Housing: "learning"
    };

    const campaign = {
      id: `cmp-${Date.now().toString(36)}`,
      title: String(form.get("title")).trim(),
      category,
      target: Number(form.get("target")),
      raised: 0,
      location: String(form.get("location")).trim(),
      status: "Active",
      endDate: String(form.get("endDate")),
      impact: String(form.get("impact")).trim(),
      art: artMap[category] || "learning"
    };

    if (!campaign.title || !campaign.location || !campaign.endDate || !campaign.impact || campaign.target < 500) {
      showToast("Complete the campaign fields.");
      return;
    }

    state.campaigns.unshift(campaign);
    saveState();
    render();
    showToast("Campaign created.");
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastRegion.appendChild(toast);
    window.setTimeout(() => {
      toast.remove();
    }, 3200);
  }

  function setView(nextView) {
    if (!viewTitles[nextView]) return;
    activeView = nextView;
    window.location.hash = nextView;
    render();
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-view-link]");
    if (!link) return;
    event.preventDefault();
    setView(link.dataset.viewLink);
  });

  document.getElementById("seed-reset").addEventListener("click", () => {
    state = structuredClone(seedState);
    donorSearch = "";
    donorSegment = "All";
    saveState();
    render();
    showToast("Demo data reset.");
  });

  window.addEventListener("hashchange", () => {
    activeView = readHashView();
    render();
  });

  render();
})();
