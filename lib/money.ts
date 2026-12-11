const inr = new Intl.NumberFormat("en-IN");

export const rupees = (n: number) => `₹${inr.format(n)}`;
