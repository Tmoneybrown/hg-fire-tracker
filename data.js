/*
  HG Fire Project Tracker — edit this file, then reload the page.
  Instructions: README.md

  asOf    Report date (YYYY-MM-DD). Fab warnings are judged against this date.
  stages  Progress columns, in order. Keep all five, including Design.
  areas   One row on the progress grid.
          stages: [Design, Field Checks, Calced, Listed, Delivered]
          true = done, false = still open.
  fab     Optional fabrication schedule. Omit it, or use [], to hide that section.
          floor     Row label
          poj       POJ date (YYYY-MM-DD)
          fabCheck  Optional. Defaults to 21 days before POJ (about 3 weeks).
          toFab     Optional. Defaults to 14 days before POJ (2 weeks).
          sent      Set true after the stock-list check has gone out.
          The row is flagged once asOf is after fabCheck and sent is not true.
          Fab check should stay before the fab date.
  notes   Optional. Omit it, or use [], to hide that section.
  city    Optional list of city submissions for the whole job.
          Omit it, or use [], to hide that section. This is job-level,
          not one row per floor. Add a named entry for each package.
          name       Label, such as "Main Building (Levels 1-5)"
          permit     Optional permit number, such as "#25110060".
                     Shown beside the package name.
          submitted  { status: "pending", "done", or "rejected", date optional }
                     "failed" is the same as "rejected". A date is YYYY-MM-DD.
          approved   Same shape. "Submitted to City" and "Approved by City".
                     "done" is a check. "rejected" is a red X.
          revisions  Optional extra rows on that same package, in order.
                     label      Left-cell label, such as "Submit Rev 1 to City"
                     submitted  Same shape as submitted above
                     approved   Same shape. The right cell stays "Approved by City".
  todos   Optional list. Omit it, or use [], to hide that section.
          text       The task
          due        Optional YYYY-MM-DD
          done       true or false
          completed  Optional YYYY-MM-DD. Shown only when done is true,
                     beside the task, such as "Completed Nov 9".
          The page sorts by due date. Tasks with no due date stay in the
          order listed, after any dated tasks. A task past asOf that is not
          done is overdue. A task due within 3 days is highlighted.
          Done tasks are struck through.
*/

var TRACKER_DATA = {
  asOf: "2026-12-21",

  stages: ["Design", "Field Checks", "Calced", "Listed", "Delivered"],

  jobs: [
    {
      number: "4396",
      name: "Moody Center (Rice University)",
      areas: [
        { name: "Level 1", stages: [true, true, true, true, true] },
        { name: "Level 2", stages: [true, true, true, true, true] },
        { name: "Level 3", stages: [true, true, true, true, true] },
        { name: "Level 4/5", stages: [true, true, true, true, true] },
        { name: "Pavilion Level 1 & 2", stages: [true, false, false, false, false] },
      ],
      fab: [
        {
          floor: "Level 3",
          poj: "2026-11-12",
          fabCheck: "2026-10-22",
          toFab: "2026-10-29",
          sent: true,
        },
        {
          floor: "Level 4/5",
          poj: "2026-11-23",
          sent: true,
        },
        {
          floor: "Pavilion Level 1 & 2",
          poj: "2027-02-01",
          sent: false,
        },
      ],
      notes: [
        "City of Houston submittal for Levels 1 to 4 due Oct 26; Level 4 sheet and calc in progress.",
        "Level 3 permit calc uses the OH1 mechanical room with the quick-response reduction to 945 sq ft.",
      ],
      city: [
        {
          name: "Main Building (Levels 1-5)",
          permit: "#25110060",
          submitted: { status: "done", date: "2026-10-28" },
          approved: { status: "rejected" },
          revisions: [
            {
              label: "Submit Rev 1 to City",
              submitted: { status: "pending" },
              approved: { status: "pending" },
            },
          ],
        },
        {
          name: "Pavilion (L1-L2)",
          permit: "#25110061",
          submitted: { status: "pending" },
          approved: { status: "pending" },
        },
      ],
      todos: [
        { text: "Change room names", done: false },
        { text: "Go over Standpipe and Pump layouts with Brent", due: "2026-11-02", done: true, completed: "2026-12-19" },
        { text: "Wait for Architects to Resubmit Standpipe", done: true, completed: "2026-12-19" },
        { text: "Create page layout for Standpipe and Pump", due: "2026-11-02", done: true, completed: "2026-11-10" },
        { text: "Send shop drawings to Clark Construction", due: "2026-11-02", done: true },
        { text: "Put heads under stairwell landings Level 1", done: true },
      ],
    },
    {
      number: "4421",
      name: "811 Louisiana St, PG Loading Dock (Pipe Replacement)",
      areas: [
        { name: "Part 1", stages: [true, true, true, true, false] },
        { name: "Part 2", stages: [true, true, true, false, false] },
      ],
      todos: [],
    },
  ],
};
