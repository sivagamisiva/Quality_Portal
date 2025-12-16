sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], function (Controller, History, MessageBox, MessageToast) {
    "use strict";

    return Controller.extend("quality.controller.ResultRecords", {

        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("RouteResultRecords").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {
            var sInspectionLot = oEvent.getParameter("arguments").InspectionLot;
            this.getView().bindElement({
                path: "/Z508_QP_INSPECTION_CDS('" + sInspectionLot + "')",
                model: "inspectionModel"
            });
        },

        onNavBack: function () {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();

            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                var oRouter = this.getOwnerComponent().getRouter();
                oRouter.navTo("RouteInspectionList", {}, true); // Back to List
            }
        },

        onSave: function () {
            var oModel = this.getView().getModel("inspectionModel");

            if (oModel.hasPendingChanges()) {
                oModel.submitChanges({
                    success: function () {
                        MessageToast.show("Results Saved Successfully");
                    },
                    error: function (oError) {
                        MessageBox.error("Error saving results: " + oError.message);
                    }
                });
            } else {
                MessageToast.show("No changes to save");
            }
        },

        onNavToComposite: function () {
            // Navigate to Usage Decision screen
            var oContext = this.getView().getBindingContext("inspectionModel");
            var sInspectionLot = oContext.getProperty("InspectionLot");

            this.getOwnerComponent().getRouter().navTo("RouteUsageDecision", {
                InspectionLot: sInspectionLot
            });
        },

        formatStatusText: function (sStatus) {
            switch (sStatus) {
                case "A": return "Approved";
                case "R": return "Rejected";
                default: return "Pending";
            }
        }
    });
});
