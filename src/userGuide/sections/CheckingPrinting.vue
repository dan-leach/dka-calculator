<template>
  <p>
    When generation finishes, the care pathway is shown on the page below the
    steps. Read through it before printing.
  </p>

  <h4>Check before you print</h4>
  <ol>
    <li>
      <strong>Patient details.</strong> The name, date of birth and NHS or
      hospital number in the header of every page must match the patient.
    </li>
    <li>
      <strong>Values used.</strong> The title page lists the weight, pH,
      bicarbonate, shock status, insulin starting rate, pre-existing diabetes
      and sex used for the calculations. If any is wrong, select <strong>Back
      to form</strong>, correct it and generate the care pathway again.
    </li>
    <li>
      <strong>Calculated values.</strong> These are pre-filled on flow charts 2,
      4, 5, 9, 11 and 13. Check them against the guideline, as the disclaimer
      requires. A red asterisk means a limit has been applied (the +3SD weight,
      the 500 mL shock bolus maximum or the 1000 mL initial fluids maximum);
      the note beside it explains.
    </li>
  </ol>
  <p>
    To see how each value was worked out, select <strong>Show working</strong>
    next to <em>Calculating protocol variables</em>. It lists the formula, any
    limit, the working and the result for each calculation.
  </p>

  <h4>Printing or saving as PDF</h4>
  <p>
    Select <strong>Print / save care pathway as PDF</strong> (the printer
    button on the right of the screen, which stays in view as you scroll; hover
    over a button to see its name). Your browser's print window opens. Only the care pathway is
    printed, not the rest of the page.
  </p>
  <ul>
    <li>Paper size: <strong>A4</strong>, portrait.</li>
    <li>Scale: <strong>100%</strong> (or <em>Default</em>); do not use "fit to page".</li>
    <li>Turn off the browser's own headers and footers if offered.</li>
    <li>
      If colours or shaded boxes are missing, turn on <em>Background
      graphics</em> (Chrome, Edge) or <em>Print backgrounds</em> (Safari,
      Firefox).
    </li>
    <li>
      To save a PDF, choose <em>Save as PDF</em> (or <em>Microsoft Print to
      PDF</em>) as the printer. The suggested file name is "DKA care pathway –
      <em>patient name</em> – <em>protocol start date</em>" (for example "DKA
      care pathway – Joe Bloggs – 2026-12-08"); you can change it when
      saving.
    </li>
  </ul>
  <p>
    The printed care pathway is 18 A4 pages. Page 11, the serial data sheet,
    is printed sideways (landscape) on the page.
  </p>

  <h4>Printing again, or changing something</h4>
  <ul>
    <li>
      To print another copy, use <strong>Print / save care pathway as
      PDF</strong> again. This does not repeat the calculation or create
      another audit record.
    </li>
    <li>
      To change an entry, select <strong>Back to form</strong> (the arrow
      button), make the change and generate again. <strong>Regenerate care
      pathway</strong> (the circular arrow button) also repeats
      the calculation. Either way, a new audit ID is created, so use the new
      care pathway and discard the old one.
    </li>
  </ul>

  <div class="alert alert-warning">
    The care pathway is part of the patient's record. File it in the notes,
    complete the sign-off box on each flow chart as you use it, and record any
    variation from the care plan.
  </div>
</template>
