sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent"
], function (Controller, UIComponent) {
    "use strict";

    return Controller.extend("quality.controller.Dashboard", {

        onNavToInspectionList: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteInspectionList");
        }
    });
});
