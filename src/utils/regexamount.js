export const rexgexAmount = (amount) => {
    return amount.toString().replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,")
};