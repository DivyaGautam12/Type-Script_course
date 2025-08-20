// literal types
var order = "pending";
var answer;
answer = 'no';
// number literal
var count;
count = 0;
// boolean literal
var isVisible;
isVisible = true;
function takeAction(action) {
    switch (action) {
        case 'add':
            console.log('add function');
            break;
        case 'update':
            console.log('update function');
            break;
        case 'delete':
            console.log('delete function');
            break;
        default:
            console.log('none');
            break;
    }
}
function printStatus(status) {
    console.log("Current state is ".concat(status));
}
printStatus('success');
var btn = {
    size: 'medium',
    color: 'green',
};
console.log(btn);
