/* Beta signup for the consumer concept pages: <form data-beta="<product>"> with email, answer and a hidden website field.
   Needs a .beta-msg element inside the form for status, and data-done for the confirmation text. */
(function () {
  const MAIL = "juliusbaliling25@gmail.com";
  const q = new URLSearchParams(location.search);
  let ref = "";
  try { ref = document.referrer && new URL(document.referrer).host !== location.host ? new URL(document.referrer).host : ""; } catch {}
  const source = [q.get("utm_source") || ref || "direct", q.get("utm_campaign")].filter(Boolean).join("/");
  document.querySelectorAll("form[data-beta]").forEach((form) => {
    const msg = form.querySelector(".beta-msg"), btn = form.querySelector("button[type=submit]"), label = btn.textContent;
    form.noValidate = true;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = form.elements.email;
      msg.textContent = "";
      email.removeAttribute("aria-invalid");
      if (!email.value.trim() || !email.checkValidity()) {
        msg.textContent = "Enter an email address like name@example.com.";
        email.setAttribute("aria-invalid", "true");
        email.focus();
        return;
      }
      btn.disabled = true;
      btn.textContent = "Sending";
      let error = "network";
      try {
        const res = await fetch("/api/beta", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ product: form.dataset.beta, email: email.value, answer: form.elements.answer.value, website: form.elements.website.value, source }),
        });
        const out = await res.json();
        if (out.ok) {
          const done = document.createElement("p");
          done.className = "beta-done";
          done.setAttribute("role", "status");
          done.tabIndex = -1;
          done.textContent = form.dataset.done;
          form.replaceWith(done);
          done.focus();
          return;
        }
        error = out.error;
      } catch {}
      btn.disabled = false;
      btn.textContent = label;
      if (error === "email") { msg.textContent = "Enter an email address like name@example.com."; return; }
      msg.textContent = error === "closed" ? "The signup list isn't open yet. " : "Your signup wasn't saved. Try again, or ";
      const a = document.createElement("a");
      a.href = `mailto:${MAIL}?subject=${encodeURIComponent("Beta: " + form.dataset.beta)}`;
      a.textContent = error === "closed" ? "Email us to hold a spot." : "email us instead.";
      msg.append(a);
    });
  });
})();
