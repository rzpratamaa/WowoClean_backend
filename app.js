const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api"
});

// LOAD DATA + TOTAL
function loadData() {
    api.get('/containers')
    .then(res => {
        let total = 0;
        let html = "";

        res.data.forEach(item => {
            total += item.weight_kg;

            html += `
                <div style="border:1px solid black; margin:10px; padding:10px;">
                    <h3>${item.container_id}</h3>
                    <p>Type: ${item.waste_type}</p>
                    <p>Weight: ${item.weight_kg} kg</p>
                    <p>Status: ${item.status}</p>

                    <button onclick="archive('${item.container_id}')">Archive</button>
                    <button onclick="hapus('${item.container_id}')">Delete</button>
                </div>
            `;
        });

        document.getElementById("data").innerHTML = html;
        document.getElementById("total").innerText = total;
    });
}

// CREATE + ERROR HANDLING
document.getElementById("form").addEventListener("submit", function(e){
    e.preventDefault();

    // reset error
    document.getElementById("err_id").innerText = "";
    document.getElementById("err_type").innerText = "";
    document.getElementById("err_weight").innerText = "";

    api.post('/containers', {
        container_id: document.getElementById("container_id").value,
        waste_type: document.getElementById("waste_type").value,
        weight_kg: document.getElementById("weight_kg").value
    })
    .then(() => {
        alert("Berhasil tambah!");
        loadData();
    })
    .catch(err => {
        let errors = err.response.data;

        if(errors.container_id){
            document.getElementById("err_id").innerText = errors.container_id[0];
        }
        if(errors.waste_type){
            document.getElementById("err_type").innerText = errors.waste_type[0];
        }
        if(errors.weight_kg){
            document.getElementById("err_weight").innerText = errors.weight_kg[0];
        }
    });
});

// ARCHIVE
function archive(id){
    api.patch(`/containers/${id}/archive`)
    .then(() => loadData());
}

// DELETE
function hapus(id){
    if(confirm("Yakin hapus?")){
        api.delete(`/containers/${id}`)
        .then(() => loadData());
    }
}

// INIT
loadData();