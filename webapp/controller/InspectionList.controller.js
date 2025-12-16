sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History"
], function (Controller, History) {
    "use strict";

    return Controller.extend("quality.controller.InspectionList", {

        onInit: function () {

        },

        onNavBack: function () {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();

            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                // If we are now the home page, navBack logic might be different or not needed,
                // but keeping it safe.
                var oRouter = this.getOwnerComponent().getRouter();
                oRouter.navTo("RouteLogin", {}, true); // Back to Login if no history
            }
        },

        onLogout: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteLogin", {}, true);
            // Optional: Clear session/models if needed here
            sap.m.MessageToast.show("Logged out successfully");
        },

        onPressItem: function (oEvent) {
            var oItem = oEvent.getSource();
            var oContext = oItem.getBindingContext("inspectionModel");
            var sInspectionLot = oContext.getProperty("InspectionLot");
            // Navigate to Result Records by default, or could enable a Choice based on status
            // For now, let's navigate to Result Records, and from there user can go to Usage Decision via a tab or button?
            // Or better: The prompt implies separate screens.
            // Let's navigate to Result Records first as per prompt flow.
            // Actually, we need to choose. 
            // In a real app we might ask, or have two buttons in the row.
            // But `type="Navigation"` implies one destination.
            // I'll route to Result Records. Inside Result Records, I can have a "Go to Usage Decision" button if ready.
            this.getOwnerComponent().getRouter().navTo("RouteResultRecords", {
                InspectionLot: sInspectionLot
            });
        },

        formatStatusText: function (sStatus) {
            switch (sStatus) {
                case "A": return "Approved";
                case "R": return "Rejected";
                default: return "Pending";
            }
        },

        formatStatusState: function (sStatus) {
            switch (sStatus) {
                case "A": return "Success"; // Green
                case "R": return "Error";   // Red
                default: return "Warning";  // Orange
            }
        }
    });
});
