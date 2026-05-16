const prenom = document.getElementById("prenom");
const nom = document.querySelector("#nom");
const tel = document.getElementById("tel");
const btn = document.getElementById("btn-add");
const tbody = document.getElementById("liste_contact");
const indice_modifier = document.getElementById("indice");
let tab_contact = [];
const searchInput = document.getElementById("search-input");

const CONTACTS_PAR_PAGE = 5;
let page_courante = 1;

btn.onclick = function(){
    if(prenom.value.trim() == "" || nom.value.trim() =="" || tel.value.trim() =="")
        {
            alert("Tous les champs sont obligatoires")

            
        }
        else{
            let c ={
                prenom:prenom.value.trim(),
                nom:nom.value.trim(),
                tel:tel.value.trim()
            };
            if(indice_modifier.value==""){
                tab_contact.push(c);
            }else{
                tab_contact[indice_modifier.value]=c;
                btn.innerText="Ajouter";
                indice_modifier.value="";
                btn.classList.remove("btn-warning");
                btn.classList.add("btn-success");
            };
            remplir_table();
            prenom.value="";
            nom.value="";
            tel.value="";

        }
}

function supprimer_contact(position){
    if(confirm('Voulez-vous supprimer ce contact?')){
        tab_contact.splice(position,1);
        remplir_table();
    }
}
function modifier_contact(position){
    indice_modifier.value= position;
    prenom.value= tab_contact[position].prenom;
    nom.value= tab_contact[position].nom;
    tel.value= tab_contact[position].tel;
    btn.innerText="Mettre a jour";
    btn.classList.remove("btn-success");
    btn.classList.add("btn-warning");
}
function rechercherContact() {
    page_courante = 1;
    remplir_table();
}

function getContactsFiltres() {
    const query = searchInput.value.trim().toLowerCase();
    if (query === "") return tab_contact;
    return tab_contact.filter(c =>
        c.prenom.toLowerCase().includes(query) ||
        c.nom.toLowerCase().includes(query) ||
        c.tel.toLowerCase().includes(query)
    );
}
function changerPage(direction) {
    const filtres = getContactsFiltres();
    const totalPages = Math.max(1, Math.ceil(filtres.length / CONTACTS_PAR_PAGE));
    page_courante = Math.min(Math.max(1, page_courante + direction), totalPages);
    remplir_table();
}
function remplir_table() {
    const filtres = getContactsFiltres();
    const totalPages = Math.max(1, Math.ceil(filtres.length / CONTACTS_PAR_PAGE));
    if (page_courante > totalPages) page_courante = totalPages;

    const debut = (page_courante - 1) * CONTACTS_PAR_PAGE;
    const fin = debut + CONTACTS_PAR_PAGE;
    const page_contacts = filtres.slice(debut, fin);

    tbody.innerHTML = "";

    if (page_contacts.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">Aucun contact trouvé.</td></tr>`;
    } else {
        page_contacts.forEach((contact, i) => {
            const indice_reel = tab_contact.indexOf(contact);
            tbody.innerHTML += `<tr>
                <td>${debut + i + 1}</td>
                <td>${contact.prenom}</td>
                <td>${contact.nom}</td>
                <td>${contact.tel}</td>
                <td>
                    <button class="btn btn-sm btn-outline-warning" onclick="modifier_contact(${indice_reel})">✏️</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="supprimer_contact(${indice_reel})">❌</button>
                </td>
            </tr>`;
        });
    }
    document.getElementById("page-info").textContent = `Page ${page_courante} / ${totalPages}`;
    document.getElementById("btn-prev").disabled = page_courante <= 1;
    document.getElementById("btn-next").disabled = page_courante >= totalPages;
}