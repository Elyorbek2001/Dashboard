const getUsers = async () => {


    try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/users");
        console.log(res);
        return res.data

    } catch (error) {
        return [];
    }

}

const tbody = document.querySelector("tbody")
const setUsers = async () => {
    const users = await getUsers();

    console.log(users);
    tbody.innerHTML = "";

    users.map((user, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
        <td>${index + 1}</td>
                        <td>${user.name}</td>
                        <td>${user.email}</td>
                        <td>${user.address.city} ${user.address.suite} ${user.address.street}</td>
                        <td>${user.phone}</td>
                        <td>${user.website}</td>
                        <td>${user.company.name}</td>
                        <td class="d-flex">
                            <button class="btn btn-dark me-2"><i class="fas fa-edit"></i></button>
                            <button class="btn btn-dark me-2" onclick="deleteUser(${user.id})"><i class="fas fa-trash"></i></button>
                        </td>
        `;
        tbody.appendChild(tr)
    })

}

setUsers();
const deleteUser = async (id) => {
    try {
        const res = await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`);
        console.log(res);
        setUsers()
        alert("Muoffaqiyatli o'chirildi")
    } catch (error) {
        console.log(error);
    }
};

const fullname = document.getElementById("name");
const email = document.getElementById("email");
const website = document.getElementById("website");
const postUser = async () => {
    try {
        const res = await axios.post("https://jsonplaceholder.typicode.com/users/",
            {
                name: fullname.value,
                email: email.value + "gmaile.com",
                website: website.value,
            }
        );
        alert("Muoffaqiyatli qoshildi")
        setUsers()


    } catch (error) {
        console.log(error);
    }
};

