import { CourseModel } from "../../db/models/course.model.js";
import { LessonModel } from "../../db/models/lesson.model.js";
import { PlanModel } from "../../db/models/plan.model.js";
import { chatBotService } from "../../utils/apiKey/api.key.js";
import { asyncHandler } from "../../utils/errors/async.handler.js";
import { successResponse } from "../../utils/success/success.response.js";
import {extractJson} from "../../utils/extractContent.js"





// export const getAllLessons = asyncHandler(async (req, res, next) => {
//   const { courseId } = req.params;
//   const lessons = await LessonModel.find({ courseId});

//   successResponse({
//     res,
//     message: "Fetched Successfally",
//     data: lessons,
//   });
// });

export const testingKnowledge = asyncHandler(async(req,res,next)=>{
  // console.log("test");
  //   console.log(Object.keys(req.body).length);
  const {courseId}=req.params;
  let prompt=``
  const course = await CourseModel.findById(courseId);
  if(!course){
    return next(new Error( "Course not found", {cause:404}))
    }
      const plan = await PlanModel.find({courseId})
    const teachingPlan = plan.teachingPlan
    const learningStyle = req.authUser.learningStyle
 if(Object.keys(req.body).length){
//case content
if("content" in req.body){
  console.log("content");
  
  const  {lectureName, content} = req.body
  prompt = `Can you provide a comprehensive review for the subject (${course.courseName}) in ${lectureName}
    for this content ${content}
    and My learning style is ${learningStyle} Include testing your knowledge with short practice questions.
     Please structure the review in a clear and organized way for easy
 `
}


  //case subtopics
  if("Subtopics" in req.body){
    console.log("subtopics");
    const {lectureName, Subtopices=[]} = req.body
prompt = `Can you provide a comprehensive review for the subject ${course.courseName}
 and lesson ${lectureName} with topics 
 ${Subtopices}
 and My learning style is ${learningStyle} Include testing your knowledge with short practice questions.
Please structure the review in a clear and organized way for easy
`
  }


 }
//  return
console.log("course");

     prompt = `Can you provide a comprehensive review for the subject (${course.courseName}) [${teachingPlan}]
     and My learning style is ${learningStyle} Include testing your knowledge with short practice questions.
     Please structure the review in a clear and organized way for easy
`
const result = await chatBotService(prompt);
  console.log(result);
  const text = result.response.candidates[0]?.content?.parts[0]?.text || "";
// return res.json(text)
  successResponse({
    res,
    data:text
  });

})


export const drill = asyncHandler(async(req,res,next)=>{
  const {courseId} = req.params;
  // console.log(req.body);
  let prompt = ``
  
  const course = await CourseModel.findById(courseId);
  if(!course){
    return next(new Error( "Course not found", {cause:404}))
  }
  // const plan = await PlanModel.findOne({courseId});
  // const teachingPlan = plan.teachingPlan
  const learningStyle = req.authUser.learningStyle
  // console.log(teachingPlan); 
  console.log(learningStyle);
  if("content" in req.body){
    // console.log("true");
    const {lectureName, content} = req.body;

  console.log("content");
  
   prompt = `
I am a student, and my learning style is ${learningStyle}.

I want you to generate a Drill of 10 MCQ (multiple choice questions) based on the subject "${course.courseName}",
 specifically in the lecture "${lectureName}", which covers the lesson on "${content}".

Please follow these instructions:

Generate exactly 10 questions, each with 4 answer options.

Each question should be clear and varied, and target different elements of the lesson.

Choose the correct answer and include it clearly.

Adapt the questions and phrasing to suit my learning style (${learningStyle}).

Return the output as a JSON object in the following structure:
{
  "drill": [
    {
      "question": "Your question here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "answer": "Correct option"
    }
    // ...repeat for 20 total questions
  ]
}



`
  }

  // return
  if("Subtopics" in req.body){
    const {lectureName, Subtopices=[]} = req.body;

console.log("its subtopics");

   prompt = `
I am a student, and my learning style is ${learningStyle}.

I want you to generate a Drill of 10 MCQ (multiple choice questions) based on the subject "${course.courseName}",
 specifically in the lecture "${lectureName}", which covers the lesson on subtopics ${Subtopices}.

Please follow these instructions:

Generate exactly 10 questions, each with 4 answer options.

Each question should be clear and varied, and target different elements of the lesson.

Choose the correct answer and include it clearly.

Adapt the questions and phrasing to suit my learning style (${learningStyle}).

Return the output as a JSON object in the following structure:
{
  "drill": [
    {
      "question": "Your question here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "answer": "Correct option"
    }
    // ...repeat for 10 total questions
  ]
}

 `
  }

 const result = await chatBotService(prompt);
  console.log(result);
  const text = result.response.candidates[0]?.content?.parts[0]?.text || "";

  const drill = extractJson(text);

  console.log(drill);
  

  successResponse({
    res,
    data:drill
  });





  
})


export const personalizedContent = asyncHandler(async(req,res,next)=>{
  const {courseId}=req.params;
  const {lectureName, content} = req.body;
  const course = await CourseModel.findById(courseId);
  if(!course){
    return next(new Error( "Course not found", {cause:404}))
    }
    const learningStyle = req.authUser.learningStyle
    const prompt = `Role: You are an expert AI educational content generator,
     specializing in adaptive learning. Your goal is to transform lesson content to match
    students' individual learning styles while maintaining clarity, engagement, and educational effectiveness.
    Task: Based on the following lesson content and student’s learning styles,
  restructure and optimize the material to ensure maximum comprehension and retention.
   Lesson Content: ${content} 
Output Format: The output should be a fully integrated lesson that presents the content 
in a way that merges different learning styles ${learningStyle} into one cohesive and engaging text,
 designed for students`

  const result = await chatBotService(prompt);
  console.log(result);
  const text = result.response.candidates[0]?.content?.parts[0]?.text || "";

  successResponse({
    res,
    data:text
  });

})



export const summery = asyncHandler(async(req,res,next)=>{
  const {courseId}=req.params;
  const {lectureName, content} = req.body;
  const course = await CourseModel.findById(courseId);
  if(!course){
    return next(new Error( "Course not found", {cause:404}))
    }
    const learningStyle = req.authUser.learningStyle
    const prompt = `Create a short summary of ${content},
     in ${course.courseName} that matches my ${learningStyle}. The summary must clearly cover:
      the content. Keep it concise, easy to follow, and tailored to how I learn best.
`

 const result = await chatBotService(prompt);
  console.log(result);
  const text = result.response.candidates[0]?.content?.parts[0]?.text || "";

  successResponse({
    res,
    data: text,
  });
})



export const review = asyncHandler(async(req,res,next)=>{
  const {courseId}=req.params;

  const course = await CourseModel.findById(courseId);
  if(!course){
    return next(new Error( "Course not found", {cause:404}))
    }
    const learningStyle = req.authUser.learningStyle
  let prompt=``
  if("content" in req.body){
      const {lectureName, content} = req.body;
       prompt = `Can you provide a comprehensive review for
the subject (${course.courseName}) in ${lectureName} and lesson (${content}) 
and My learning style is ${learningStyle}
Include review key concepts and definitions.
Please structure the review in a clear and organized way for easy`
  }
if("Subtopices" in req.body){
  const {lectureName, Subtopices=[]} = req.body;
  prompt = `Can you provide a comprehensive review for the subject ${course.courseName} and lesson (${lectureName})
   with topics [${Subtopices}] 
and My learning style is ${learningStyle} 
Include review key concepts and definitions.
Please structure the review in a clear and organized way for easy
`
}


const result = await chatBotService(prompt);
  console.log(result);
  const text = result.response.candidates[0]?.content?.parts[0]?.text || "";

  successResponse({
    res,
    data: text,
  });
    
})



export const learningWithExamples = asyncHandler(async(req,res,next)=>{
  const {courseId}=req.params;
    const course = await CourseModel.findById(courseId);
  if(!course){
    return next(new Error( "Course not found", {cause:404}))
    }
    const learningStyle = req.authUser.learningStyle
  let prompt=``
  if("content" in req.body){
  const {lectureName, content} = req.body;

     prompt = `Can you provide a comprehensive review for
 the subject ${course.courseName} in ${lectureName} and lesson (${content}) with topics
  and My learning style is ${learningStyle} Include learning through examples and applications

Please structure the review in a clear and organized way for easy`
  }
  if("Subtopices" in req.body){
    const {lectureName, Subtopices=[]}=req.body
    prompt = `Can you provide a comprehensive review for the subject (${course.courseName}) 
    and lesson (${lectureName}) with topics [${Subtopices}] and My learning style is
    ${learningStyle} Include learning through examples and applications
Please structure the review in a clear and organized way for easy
`
  }

const result = await chatBotService(prompt);
  console.log(result);
  const text = result.response.candidates[0]?.content?.parts[0]?.text || "";

  successResponse({
    res,
    data: text,
  });

})


// export const testingKnowledgeForLecture = asyncHandler(async(req,res,next)=>{
//   const {courseId}=req.params;
//   const {lectureName, content} = req.body;
 
//   const course = await CourseModel.findById(courseId);
//   if(!course){
//     return next(new Error( "Course not found", {cause:404}))
//     }
//       const plan = await PlanModel.find({courseId})
//     const teachingPlan = plan.teachingPlan
//     const learningStyle = req.authUser.learningStyle
//     const prompt = `Can you provide a comprehensive review for the subject (${course.courseName}) in ${lectureName}
//     for this content ${content}
//      and My learning style is ${learningStyle} Include testing your knowledge with short practice questions.
//      Please structure the review in a clear and organized way for easy
// `
// const result = await chatBotService(prompt);
//   console.log(result);
//   const text = result.response.candidates[0]?.content?.parts[0]?.text || "";
// // return res.json(text)
//   successResponse({
//     res,
//     data:text
//   });

// })