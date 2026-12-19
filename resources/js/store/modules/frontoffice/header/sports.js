import api from "@/services/axios";

const state = () => ({
    infosSportsStatus: null,
    infosSportsMessage: null,
    infosSportsData: [],
});

const getters = {
    getInfosSportsStatus(state) {
        return state.infosSportsStatus;
    },

    getInfosSportsMessage(state) {
        return state.infosSportsMessage;
    },

    getInfosSportsData(state) {
        return state.infosSportsData;
    },
};

const actions = {
    async sportsDataRequest({ commit }) {
        commit("setInfosSportsStatus", "loading");
        commit("setInfosSportsMessage", null);

        try {
            const response = await api.get("/frontoffice/header/sports");

            commit("setInfosSportsStatus", "success");
            commit("setInfosSportsMessage", response.data.message ?? null);
            commit(
                "setInfosSportsData",
                Array.isArray(response.data.data) ? response.data.data : [],
            );

            return response.data.data;
        } catch (error) {
            commit("setInfosSportsStatus", "error");
            commit(
                "setInfosSportsMessage",
                error.response?.data?.message ?? "Erreur réseau",
            );
            commit("setInfosSportsData", []);

            return null;
        }
    },
};

const mutations = {
    setInfosSportsStatus(state, value) {
        state.infosSportsStatus = value;
    },

    setInfosSportsMessage(state, value) {
        state.infosSportsMessage = value;
    },

    setInfosSportsData(state, value) {
        state.infosSportsData = value;
    },
};

export default {
    namespaced: true,
    state,
    getters,
    actions,
    mutations,
};
