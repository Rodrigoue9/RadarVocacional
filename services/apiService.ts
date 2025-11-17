import { UserData, Scores, Area, Course } from '../types';
import { COURSES } from '../constants/quiz';

interface LeadResult {
  area: Area;
  courses: Course[];
}

// This function now submits the lead data to formsubmit.co
export const submitLead = async (userData: UserData, scores: Scores): Promise<LeadResult> => {
  console.log("Submitting lead to formsubmit.co...");
  
  // 1. Calculate the winning area from the scores
  let winningArea: Area = Area.TECNOLOGIA;
  let maxScore = -1;

  for (const area in scores) {
    if (scores[area as Area] > maxScore) {
      maxScore = scores[area as Area];
      winningArea = area as Area;
    }
  }
  
  // 2. Get the list of recommended courses for the winning area
  const recommendedCourses = COURSES[winningArea] || [];

  // 3. Construct the payload with user data, test results, and formsubmit.co settings
  const payload = {
    ...userData, // name, email, whatsapp
    _subject: `Novo Lead do Radar Vocacional: ${userData.name}`,
    "Área Vocacional": winningArea,
    "Cursos Recomendados": recommendedCourses.map(c => c.name).join(', '),
    _captcha: 'false', // Disables CAPTCHA for AJAX requests, important for a smooth UX
    _template: 'table', // Optional: asks formsubmit to format the email as a table
    _autoresponse: `Olá ${userData.name},\n\nObrigado por completar o Radar Vocacional! Seu perfil é ${winningArea}.\n\nEm breve, um de nossos especialistas entrará em contato com mais informações sobre os cursos recomendados para você.\n\nAtenciosamente,\nEquipe Radar Vocacional`,
  };

  // 4. Send the data to the formsubmit.co endpoint using an AJAX request
  try {
    const response = await fetch('https://formsubmit.co/ajax/rodrigoflavioalvesdacosta@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Form submission failed');
    }

    console.log("Lead submitted successfully to formsubmit.co.");

    // 5. Return the calculated result to be displayed on the application's result page
    return {
      area: winningArea,
      courses: recommendedCourses,
    };
  } catch (error) {
    console.error("Error submitting lead to formsubmit.co:", error);
    // Propagate the error to be handled by the UI
    throw error;
  }
};