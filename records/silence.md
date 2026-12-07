---
layout: home
title: The Silence
collection_label: Archives / Accession 91-R
permalink: /archives/silence/
script: /assets/js/reconcile.js
---

<p class="lede">In 2004 a return envelope was found behind the blank leaf in the central register. A file can be associated with it using the three fields on the reconciliation slip.</p>

<form class="reconcile" data-reconcile hidden>
  <h2>Reconcile accession 91-R</h2>
  <p>Compare the source records. The desk accepts one value from each record.</p>
  <label for="routing">Routing word on <a href="{{ '/archives/concordance/' | relative_url }}#fragment-11-b">the reverse of fragment 11-B</a></label>
  <input id="routing" name="routing" autocomplete="off" spellcheck="false" required>
  <label for="suffix">Corrected suffix in <a href="{{ '/archives/observations/' | relative_url }}#observation-447-a">observation 447-A</a></label>
  <input id="suffix" name="suffix" inputmode="numeric" required>
  <label for="room">Room on <a href="{{ '/convocation/' | relative_url }}#the-1991-slip">the 1991 slip</a></label>
  <input id="room" name="room" inputmode="numeric" required>
  <div class="form-actions">
    <button type="submit">Check the register</button>
    <button type="reset" class="quiet">Clear entries</button>
  </div>
  <p id="reconcile-status" role="status"></p>
  <p id="reconcile-result" hidden><a href="{{ '/archives/silence/return/' | relative_url }}">Read the returned transcription →</a></p>
</form>

<noscript><p>The reconciliation desk requires JavaScript. Its <a href="{{ '/archives/silence/return/' | relative_url }}">transcribed return</a> is also available.</p></noscript>
