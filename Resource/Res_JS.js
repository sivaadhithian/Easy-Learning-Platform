/*
function goBack() {
    window.history.back();
}
*/

function goBack() {
    window.parent.frames['mainframe'].history.back();
}