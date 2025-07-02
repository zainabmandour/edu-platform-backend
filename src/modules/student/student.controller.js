import {Router} from 'express';
import { authentication } from '../../middleware/authentication.js';
import { authorization } from '../../middleware/authorization.js';
import { endpoint } from './student.endpoint.js';
import * as studentServices from "./student.service.js"
const router = Router();




// router.get("/:courseId/course-plan", 
//     authentication,
//     authorization(endpoint.study),
//     studentServices.getCoursePlan
// )

// router.get("/:courseId/get-lessons", 
//     authentication,
//     authorization(endpoint.study),
//     studentServices.getAllLessons
// )
router.post("/:courseId/drill", 
    authentication,
    authorization(endpoint.study),
    studentServices.drill
   
)
router.post("/:courseId/test-knowledge", 
    authentication,
    authorization(endpoint.study),
    studentServices.testingKnowledge
)


router.post("/:courseId/personalized-content", 
    authentication,
    authorization(endpoint.study),
    studentServices.personalizedContent
)

router.post("/:courseId/summery", 
    authentication,
    authorization(endpoint.study),
    studentServices.summery
)

router.post("/:courseId/review", 
    authentication,
    authorization(endpoint.study),
    studentServices.review
)

// router.post("/:courseId/review", 
//     authentication,
//     authorization(endpoint.study),
//     studentServices.review
// )
router.post("/:courseId/examples-and-applications", 
    authentication,
    authorization(endpoint.study),
    studentServices.learningWithExamples
)
// router.post("/:courseId/test-questions-lec", 
//     authentication,
//     authorization(endpoint.study),
//     studentServices.testingKnowledgeForLecture
// )

export default router;