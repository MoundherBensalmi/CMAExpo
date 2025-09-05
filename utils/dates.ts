export const datesDifference = (date1: Date, date2: Date): number => {
    const msPerDay = 1000 * 60 * 60 * 24;
    return Math.floor(
        (date1.getTime() - date2.getTime()) / msPerDay
    );
}

export const formatFullDate = (date: Date | string, locale: string = "en-US"): string => {
    const d: Date = typeof date === "string" ? new Date(date) : date;

    const options: Intl.DateTimeFormatOptions = {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    };

    return d.toLocaleDateString(locale, options);
};