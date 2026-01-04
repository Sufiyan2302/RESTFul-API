let form = document.querySelector("#myform");
let patchform = document.querySelector("#myformpatch");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const obj = Object.fromEntries(data.entries());
    console.log(obj);

    await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(obj),
    });

    form.reset();
    gettingdata();
  });
}

if (patchform) {
  patchform.addEventListener("submit", async (e) => {
    e.preventDefault();
    const patchdata = new FormData(patchform);
    const patchobj = Object.fromEntries(patchdata.entries());
    console.log(patchobj);
    const pathParts = window.location.pathname.split("/").filter(Boolean);
    const id = pathParts[pathParts.length - 1];

    console.log("PATCH PAGE ID:", id);
    await fetch(`/patch/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patchobj),
    });

    patchform.reset();
    gettingdata();
  });
}

async function gettingdata() {
  try {
    const res = await fetch("/api/users");
    const data = await res.json();
    console.log(data);
  } catch (err) {}
}

gettingdata();
