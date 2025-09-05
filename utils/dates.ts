export const datesDifference = (date1: Date, date2 : Date): number => {
    const msPerDay = 1000 * 60 * 60 * 24;
    return Math.floor(
        (date1.getTime() - date2.getTime()) / msPerDay
    );
}