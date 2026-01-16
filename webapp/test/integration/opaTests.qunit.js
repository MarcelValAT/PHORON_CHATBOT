/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["aichatbot/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
