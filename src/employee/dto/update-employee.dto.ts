export class UpdateEmployeeDto {
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  position?: string;
  department?: string;
  salary?: number;
  hireDate?: string; // format: 'YYYY-MM-DD'
}
