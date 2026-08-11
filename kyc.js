const KYC_KEY = "kycData";


function loadKYC() {

    let data = {};

    try {
        data = JSON.parse(
            localStorage.getItem(KYC_KEY) || "{}"
        );
    } catch {
        data = {};
    }


    setText("kycName", data.name);

    setText("kycFatherName", data.fatherName);

    setText("kycCustomerId", data.customerId);

    setText("kycAccountNo", data.accountNo);

    setText("kycAddress", data.address);

    setText("kycPin", data.pin);

    setText("kycState", data.state);

    setText("kycCountry", data.country);

    setText("kycMobile", data.mobile);

    setText("kycEmail", data.email);

    setText("kycDob", formatDate(data.dob));

    setText("kycAadhaar", data.aadhaar);

    setText("kycPan", data.pan);

    setText("kycNomineeName", data.nomineeName);

    setText("kycNomineeRelation", data.nomineeRelation);

    setText("kycNomineeAge", data.nomineeAge);

    setText("kycNomineeAccount", data.nomineeAccount);

}


function setText(id, value) {

    const element = document.getElementById(id);

    if (!element) {
        return;
    }

    element.textContent =
        String(value || "").toUpperCase();

}
function goBack() {
    window.location.href = "index.html";
}


function formatDate(date) {

    if (!date) {
        return "";
    }

    const parts = date.split("-");

    if (parts.length !== 3) {
        return date;
    }

    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}


loadKYC();


// Automatically open print dialog
window.addEventListener("load", () => {

    setTimeout(() => {

        window.print();

    }, 400);

});