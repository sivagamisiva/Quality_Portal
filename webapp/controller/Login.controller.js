sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, MessageBox, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("quality.controller.Login", {

        onLogin: function () {
            var oUsername = this.getView().byId("usernameInput").getValue();
            var oPassword = this.getView().byId("passwordInput").getValue();

            if (!oUsername || !oPassword) {
                MessageBox.error("Please enter both username and password.");
                return;
            }

            // Get reference to OData model
            var oModel = this.getOwnerComponent().getModel("loginModel");

            // Setup filters
            var aFilters = [];
            aFilters.push(new Filter("username", FilterOperator.EQ, oUsername));
            aFilters.push(new Filter("password", FilterOperator.EQ, oPassword));

            var that = this;

            // Call CDS Service
            // URL: /Z508_QP_LOGIN_CDS
            oModel.read("/Z508_QP_LOGIN_CDS", {
                filters: aFilters,
                success: function (oData) {
                    if (oData && oData.results && oData.results.length > 0) {
                        var oResult = oData.results[0];
                        if (oResult.login_status === "Success") {
                            // Navigate to Inspection List directly
                            var oRouter = that.getOwnerComponent().getRouter();
                            oRouter.navTo("RouteInspectionList");
                        } else {
                            MessageBox.warning("Invalid Credentials");
                        }
                    } else {
                        // Fallback if no record found (should ideally return invalid creds from backend logic if not found, but handling empty here)
                        MessageBox.warning("Invalid Credentials");
                    }
                },
                error: function (oError) {
                    MessageBox.error("Login failed. Please try again later. " + oError.message);
                }
            });
        }
    });
});
