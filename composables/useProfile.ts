import { contacts, education, jobs, petProjects, profile, sketchCaptions, skills, stats } from '~/data/profile'
import { educationEn, jobsEn, petProjectsEn, profileEn, sketchCaptionsEn, skillsEn, statsEn } from '~/data/profile.en'

// Контент главной и резюме на языке страницы.
export function useProfile() {
  const { en } = useLocale()
  return en.value
    ? { contacts, profile: profileEn, stats: statsEn, jobs: jobsEn, petProjects: petProjectsEn, skills: skillsEn, education: educationEn, sketchCaptions: sketchCaptionsEn }
    : { contacts, profile, stats, jobs, petProjects, skills, education, sketchCaptions }
}
