
import { Schema, Types, model } from "mongoose";
import { PlanModel } from "./plan.model.js";
import { LessonModel } from "./lesson.model.js";
import { ExamModel } from "./exam.js";
import { SyllabusModel } from "./syllabus.js";
import { AssignmentModel } from "./assignment.js";
import { ActivityModel } from "./activitis.js";

const courseSchema = new Schema({
    courseName:{type:String, required:true},
    courseCode:{type:String, required:true, unique:true},
    domain:{type:String},
    subdomain:{type:String},
    createdBy:{type:Types.ObjectId, ref:"User"},
    level:{type:String}
    // syllabus:[],
    

},
  
{timestamps:true, strict:false});

courseSchema.pre("findOneAndDelete", async function (next) {
  const id = this.getQuery()._id;

  // console.log("deleting ", id);

  await Promise.all([
    PlanModel.deleteMany({ courseId: id }),
    LessonModel.deleteMany({ courseId: id }),
    ExamModel.deleteMany({ courseId: id }),
    SyllabusModel.deleteMany({ courseId: id }),
    AssignmentModel.deleteMany({ courseId: id }),
    ActivityModel.deleteMany({ courseId: id }),
  ]);

  next();
});


export const CourseModel = model("Course", courseSchema);



