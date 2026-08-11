const KYC_KEY = "kycData";

const fields = [
    "name",
    "fatherName",
    "customerId",
    "accountNo",
    "mobile",
    "email",
    "dob",
    "aadhaar",
    "pan",
    "address",
    "tehsil",
    "district",
    "pin",
    "state",
    "country",
    "nomineeName",
    "nomineeRelation",
    "nomineeAge",
    "nomineeAccount"
];


// CAPITAL LETTER
document.querySelectorAll("input, textarea").forEach(input => {

    input.addEventListener("input", () => {

        if (input.type !== "date") {
            input.value = input.value.toUpperCase();
        }

        autoSave();
    });

});


// LOAD SAVED DATA
function loadData() {

    let data = {};

    try {
        data = JSON.parse(
            localStorage.getItem(KYC_KEY) || "{}"
        );
    } catch {
        data = {};
    }


    fields.forEach(id => {

        const element = document.getElementById(id);

        if (element && data[id] !== undefined) {
            element.value = data[id];
        }

    });
}


// GET DATA
function getData() {

    const data = {};

    fields.forEach(id => {

        const element = document.getElementById(id);

        if (element) {
            data[id] = element.value.trim().toUpperCase();
        }

    });

    return data;
}


// AUTO SAVE
function autoSave() {

    localStorage.setItem(
        KYC_KEY,
        JSON.stringify(getData())
    );
}


// MANUAL SAVE
function saveData() {

    autoSave();

    const status = document.getElementById("status");

    status.textContent = "✓ KYC DETAILS SAVED";

    setTimeout(() => {
        status.textContent = "";
    }, 2000);
}


// CLEAR
function clearData() {

    const confirmClear =
        confirm("Are you sure you want to clear all KYC details?");

    if (!confirmClear) {
        return;
    }

    localStorage.removeItem(KYC_KEY);

    fields.forEach(id => {

        const element = document.getElementById(id);

        if (element) {
            element.value = "";
        }

    });

    document.getElementById("tehsil").value = "RANIA";
    document.getElementById("district").value = "SIRSA";
    document.getElementById("state").value = "HARYANA";
    document.getElementById("country").value = "INDIA";

    document.getElementById("status").textContent =
        "KYC DETAILS CLEARED";
}


// OPEN FORM
function openKYC() {

    autoSave();

    window.location.href = "kyc.html";
}


// BACK
function goBack() {

    window.location.href = "index.html";
}


loadData();