/** Domain model — pure TypeScript interface, no framework dependencies */
export interface User {
  userId: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  suffix?: string;
  email: string;
  dateOfBirth: string;
  citizenshipStatus?: string;
  primaryPhone?: string;
  city: string;
  state: string;
  schoolName: string;
  enrollmentStatus?: string;
  degreeLevel?: string;
  programOfStudy?: string;
  accountStatus?: string;
}
