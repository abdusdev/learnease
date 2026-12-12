import FormField from "../../../components/ui/FormField.jsx";
import ErrorState from "../../../components/ui/ErrorState.jsx";
import Button from "../../../components/ui/Button.jsx";
import { OTHER_SUBJECT } from "../lib/courseChoices.js";

export default function EnrolledCourseField({ learning, includeOther = false, optional = false, ...props }) {
  const unavailable = props.value && props.value !== OTHER_SUBJECT && !learning.enrolled.some((course) => course.id === props.value);
  const missing = Object.keys(learning.state).length > learning.enrolled.length;
  return <div className="space-y-2">
    <FormField as="select" hint={optional ? "Optional. The course name will be included at the start of the assignment name." : "Choose an enrolled course, or Other for a custom subject."} {...props}>
      <option value="">{optional ? "No course" : "Choose a subject"}</option>
      {learning.enrolled.map((course) => <option key={course.id} value={course.id}>{course.title}</option>)}
      {unavailable && <option value={props.value}>Selected course unavailable — choose another{includeOther ? " or Other" : ""}</option>}
      {includeOther && <option value={OTHER_SUBJECT}>Other</option>}
    </FormField>
    {learning.coursesLoading && <p role="status" className="text-sm text-muted">Loading your enrolled courses… Available options can still be used.</p>}
    {learning.error && <ErrorState message={learning.error} onRetry={learning.retry} retryLabel="Retry learning data" />}
    {learning.coursesError && <ErrorState message={learning.coursesError} onRetry={learning.retryCourses} retryLabel="Retry course loading" />}
    {missing && !learning.error && <p role="status" className="text-sm text-muted">Some enrolled courses are unavailable.{includeOther ? " You can use Other to keep a custom subject." : " You can keep the assignment without a course."}</p>}
    {!learning.enrolled.length && !learning.coursesLoading && !learning.error && !missing && <p className="text-sm text-muted">No enrolled courses yet.{includeOther ? " Choose Other to enter a subject." : " You can save without a course."} <Button to="/courselist" variant="secondary" className="mt-2">Browse courses</Button></p>}
  </div>;
}
