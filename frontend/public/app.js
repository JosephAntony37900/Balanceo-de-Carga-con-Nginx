const LOAD_BALANCER_URL = "https://frimeet.fun";

async function hacerPeticion() {
    const res = await fetch(LOAD_BALANCER_URL);
    document.getElementById("response").innerText = await res.text();
}
