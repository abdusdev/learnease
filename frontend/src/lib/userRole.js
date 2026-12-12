export function userRole(user) {
  const role = user?.unsafeMetadata?.role;
  return role === 'student' || role === 'teacher' ? role : null;
}

export async function saveUserRole(user, role) {
  if (!user || !['student', 'teacher'].includes(role)) throw new Error('Choose a role.');
  return user.update({ unsafeMetadata: { ...user.unsafeMetadata, role } });
}
