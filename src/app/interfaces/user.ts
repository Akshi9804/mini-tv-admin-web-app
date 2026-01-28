export interface User {
  id: string;
  email: string;
  name: string;
  dob: string;             
  role: 'USER' | 'CREATOR' | 'ADMIN' ;
  status: 'ACTIVE' | 'INACTIVE' | 'BLOCKED' ;
  displayPic: string | null;
  createdAt: number;      
  updatedAt: number;      
}
