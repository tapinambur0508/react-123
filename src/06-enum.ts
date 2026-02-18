enum Status {
  Active,
  Paused,
  Deleted,
  Disabled,
}

const status: Status = Status.Active;
console.log(status); // 0

enum PrivacyLevel {
  Private = "Private",
  Public = "Public",
}

const accessLevel: PrivacyLevel = PrivacyLevel.Public;
console.log(accessLevel); // "Public"
