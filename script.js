document.getElementById("parkingForm").addEventListener("submit", async function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const vehicle_number = document.getElementById("vehicle_number").value;
    const vehicle_type = document.getElementById("vehicle_type").value;
    const slot_number = document.getElementById("slot_number").value;

    try {

        // Add Owner
        let res1 = await fetch("http://localhost:3000/addOwner", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, phone })
        });

        let data1 = await res1.json();

        // Add Vehicle
        let res2 = await fetch("http://localhost:3000/addVehicle", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                owner_id: data1.ownerId,
                vehicle_number,
                vehicle_type
            })
        });

        let data2 = await res2.json();

        // Add Parking
        let res3 = await fetch("http://localhost:3000/addParking", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                vehicle_id: data2.vehicleId,
                slot_number
            })
        });

        let data3 = await res3.json();

        if (!res3.ok) {
            alert(data3.message);
            return;
        }

        alert("Parking Data Saved!");

    } catch (error) {

        console.log(error);
        alert("Error Saving Data");

    }

});