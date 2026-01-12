/**
 * attach eventlistener to my button
 * create func to make api call
 * create a func to render data in UI
 */

const btn = document.getElementById("show-products");
const listContainer = document.getElementById("product-List");
const BASEURL = "https://dummyjson.com";

btn.addEventListener("click", handleClick);

function handleClick() {
  // api call

  getData(BASEURL)
    .then((data) => renderData(listContainer, data.products))
    .catch((error) => renderError(listContainer, error));
}

// Using aysnc function to handle delay

async function getData(url) {
  try {
    console.log("api call initiated");
    const data = await fetch(`${url}/products`);
    if (!data.status) {
      throw new Error("Error Occured");
    }
    return data.json();
  } catch (e) {
    throw new Error("Network call failed");
  } finally {
    console.log("api called successfully");
  }
}

function renderData(container, apiData) {
  container.innerHTML = "";

  apiData.forEach((item) => {
    const list = document.createElement("li");
    list.innerText = item.title;
    container.appendChild(list);
  });
}

function renderError(container, apiError) {
  container.innerHTML = "";

  const list = document.createElement("li");
  list.innerText = apiError;
  container.appendChild(list);
}
