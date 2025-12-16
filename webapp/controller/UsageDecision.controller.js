sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], function (Controller, History, MessageBox, MessageToast) {
    "use strict";

    return Controller.extend("quality.controller.UsageDecision", {

        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("RouteUsageDecision").attachPatternMatched(this._onObjectMatched, this);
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
                oRouter.navTo("RouteInspectionList", {}, true);
            }
        },

        calculateTotal: function (fUnrestricted, fBlocked, fProduction) {
            var total = (parseFloat(fUnrestricted) || 0) + (parseFloat(fBlocked) || 0) + (parseFloat(fProduction) || 0);
            return total; // Format as needed
        },

        _validateQuantities: function () {
            var oContext = this.getView().getBindingContext("inspectionModel");
            var fLotQty = parseFloat(oContext.getProperty("LotQuantity")) || 0;

            var fUnrestricted = parseFloat(oContext.getProperty("Unrestricted")) || 0;
            var fBlocked = parseFloat(oContext.getProperty("Blocked")) || 0;
            var fProduction = parseFloat(oContext.getProperty("Production")) || 0;

            var fTotal = fUnrestricted + fBlocked + fProduction;

            if (Math.abs(fTotal - fLotQty) > 0.001) { // Float comparison
                return false;
            }
            return true;
        },

        onApprove: function () {
            this._submitDecision("A");
        },

        onReject: function () {
            this._submitDecision("R");
        },

        _submitDecision: function (sDecision) {
            if (!this._validateQuantities()) {
                MessageBox.error("Total stock quantity (Unrestricted + Blocked + Production) must equal Lot Quantity.");
                return;
            }

            var oModel = this.getView().getModel("inspectionModel");
            var oContext = this.getView().getBindingContext("inspectionModel");
            var sPath = oContext.getPath();

            oModel.setProperty(sPath + "/UsageDecisionCode", sDecision);

            if (oModel.hasPendingChanges()) {
                oModel.submitChanges({
                    success: function () {
                        MessageToast.show("Usage Decision Saved: " + (sDecision === "A" ? "Approved" : "Rejected"));
                    },
                    error: function (oError) {
                        MessageBox.error("Error saving decision: " + oError.message);
                    }
                });
            }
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
                case "A": return "Success";
                case "R": return "Error";
                default: return "Warning";
            }
        }
    });
});
