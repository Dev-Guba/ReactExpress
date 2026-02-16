import Http from "./Http"

const API = {
    CreateUserAPI: (data) => {
        return Http.post("/api/create-user", data);
    },

    UpdateUserAPI: (id, data) => {
        return Http.put(`/api/update-user/${id}`,data);
    },

    GetUsersAPI: () => {
        return Http.get("api/users");
    },

    DeleteUserAPI: (id) => {
        return Http.delete(`api/delete-user/${id}`)
    }
}

export default API;