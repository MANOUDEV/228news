import api from "@/services/axios";

const state = () => ({
    infosSocieteStatus: null,
    infosSocieteMessage: null,
    infosSocieteData: [],
});

const getters = {
    getInfosSocieteStatus(state) {
        return state.infosSocieteStatus;
    },

    getInfosSocieteMessage(state) {
        return state.infosSocieteMessage;
    },

    getInfosSocieteData(state) {
        return state.infosSocieteData;
    },
};

const actions = {
    async societeDataRequest({ commit }) {
        commit("setInfosSocieteStatus", "loading");
        commit("setInfosSocieteMessage", null);

        try {
            const response = await api.get("/frontoffice/header/societe");

            commit("setInfosSocieteStatus", "success");
            commit("setInfosSocieteMessage", response.data.message ?? null);
            commit(
                "setInfosSocieteData",
                Array.isArray(response.data.data) ? response.data.data : [],
            );

            return response.data.data;
        } catch (error) {
            commit("setInfosSocieteStatus", "error");
            commit(
                "setInfosSocieteMessage",
                error.response?.data?.message ?? "Erreur réseau",
            );
            commit("setInfosSocieteData", []);

            return null;
        }
    },
};

const mutations = {
    setInfosSocieteStatus(state, value) {
        state.infosSocieteStatus = value;
    },

    setInfosSocieteMessage(state, value) {
        state.infosSocieteMessage = value;
    },

    setInfosSocieteData(state, value) {
        state.infosSocieteData = value;
    },
};

export default {
    namespaced: true,
    state,
    getters,
    actions,
    mutations,
};
