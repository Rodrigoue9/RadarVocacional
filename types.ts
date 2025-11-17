
export enum Area {
  TECNOLOGIA = 'Tecnologia',
  NEGOCIOS = 'Negócios',
  CRIATIVA = 'Criativa',
  HUMANAS = 'Humanas',
  JURIDICA = 'Jurídica',
}

export interface Answer {
  text: string;
  area: Area;
}

export interface Question {
  text: string;
  answers: Answer[];
}

export type Scores = Record<Area, number>;

export interface Course {
    name: string;
    description: string;
}

export type CourseMap = Record<Area, Course[]>;

export interface UserData {
  name: string;
  email: string;
  whatsapp: string;
}
