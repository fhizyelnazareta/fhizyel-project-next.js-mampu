export function formatCompanyCatchphrase(catchPhrase: string): string {
  return catchPhrase;
}

export function toDisplayAddress(address: {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
}): string {
  return `${address.street}, ${address.suite} • ${address.city} ${address.zipcode}`;
}

