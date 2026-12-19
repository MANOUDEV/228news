import api from "@/services/axios";

const state = () => ({
    infosChroniquesStatus: null,
    infosChroniquesMessage: null,
    infosChroniquesData: [],

    infosCommuniqueStatus: null,
    infosCommuniqueMessage: null,
    infosCommuniqueData: [],

    infosEconomieStatus: null,
    infosEconomieMessage: null,
    infosEconomieData: [],
});

const getters = {
    getInfosChroniquesStatus(state) {
        return state.infosChroniquesStatus;
    },

    getInfosChroniquesMessage(state) {
        return state.infosChroniquesMessage;
    },

    getInfosChroniquesData(state) {
        return state.infosChroniquesData;
    },

    getInfosCommuniqueStatus(state) {
        return state.infosCommuniqueStatus;
    },

    getInfosCommuniqueMessage(state) {
        return state.infosCommuniqueMessage;
    },

    getInfosCommuniqueData(state) {
        return state.infosCommuniqueData;
    },

    getInfosEconomieStatus(state) {
        return state.infosEconomieStatus;
    },

    getInfosEconomieMessage(state) {
        return state.infosEconomieMessage;
    },

    getInfosEconomieData(state) {
        return state.infosEconomieData;
    },
};

const actions = {
    async chroniquesDataRequest({ commit }) {
        commit("setInfosChroniquesStatus", "loading");
        commit("setInfosChroniquesMessage", null);

        try {
            const response = await api.get("/frontoffice/header/chroniques");

            commit("setInfosChroniquesStatus", "success");
            commit("setInfosChroniquesMessage", response.data.message ?? null);
            commit(
                "setInfosChroniquesData",
                Array.isArray(response.data.data) ? response.data.data : [],
            );

            return response.data.data;
        } catch (error) {
            commit("setInfosChroniquesStatus", "error");
            commit(
                "setInfosChroniquesMessage",
                error.response?.data?.message ?? "Erreur réseau",
            );
            commit("setInfosChroniquesData", []);

            return null;
        }
    },

    async communiqueDataRequest({ commit }) {
        commit("setInfosCommuniqueStatus", "loading");
        commit("setInfosCommuniqueMessage", null);

        try {
            const response = await api.get("/frontoffice/header/communique");

            commit("setInfosCommuniqueStatus", "success");
            commit("setInfosCommuniqueMessage", response.data.message ?? null);
            commit(
                "setInfosCommuniqueData",
                Array.isArray(response.data.data) ? response.data.data : [],
            );

            return response.data.data;
        } catch (error) {
            commit("setInfosCommuniqueStatus", "error");
            commit(
                "setInfosCommuniqueMessage",
                error.response?.data?.message ?? "Erreur réseau",
            );
            commit("setInfosCommuniqueData", []);

            return null;
        }
    },

    async economieDataRequest({ commit }) {
        commit("setInfosEconomieStatus", "loading");
        commit("setInfosEconomieMessage", null);

        try {
            const response = await api.get("/frontoffice/header/economie");

            commit("setInfosEconomieStatus", "success");
            commit("setInfosEconomieMessage", response.data.message ?? null);
            commit(
                "setInfosEconomieData",
                Array.isArray(response.data.data) ? response.data.data : [],
            );

            return response.data.data;
        } catch (error) {
            commit("setInfosEconomieStatus", "error");
            commit(
                "setInfosEconomieMessage",
                error.response?.data?.message ?? "Erreur réseau",
            );
            commit("setInfosEconomieData", []);

            return null;
        }
    },
};

const mutations = {
    setInfosChroniquesStatus(state, value) {
        state.infosChroniquesStatus = value;
    },

    setInfosChroniquesMessage(state, value) {
        state.infosChroniquesMessage = value;
    },

    setInfosChroniquesData(state, value) {
        state.infosChroniquesData = value;
    },

    setInfosCommuniqueStatus(state, value) {
        state.infosCommuniqueStatus = value;
    },

    setInfosCommuniqueMessage(state, value) {
        state.infosCommuniqueMessage = value;
    },

    setInfosCommuniqueData(state, value) {
        state.infosCommuniqueData = value;
    },

    setInfosEconomieStatus(state, value) {
        state.infosEconomieStatus = value;
    },

    setInfosEconomieMessage(state, value) {
        state.infosEconomieMessage = value;
    },

    setInfosEconomieData(state, value) {
        state.infosEconomieData = value;
    },
};

export default {
    namespaced: true,
    state,
    getters,
    actions,
    mutations,
};
