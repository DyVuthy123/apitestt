fetch('https://lanhphalla03.github.io/Ten11-API/card.json')
  .then(res => res.json())
  .then(items => {
    let show = "";
    items.forEach((pro) => {
      show +=`
        <div style="width: 300px; height: 400px;" class="card col-4 m-2 shadow">
          <img style="height: 200px;" src="${pro.image}" alt="" class="card-img-top object-fit-contain p-2">
          <div class="card-body">
            <p class="card-text">${pro.name}</p>
            <p class="text-success fw-bold">$${pro.price}</p>
            <a href="#" class="btn btn-primary">Buy</a>
          </div>
        </div>
      `
    })
    document.getElementById('pro').innerHTML = show
  })
  .catch(err => console.error(err))