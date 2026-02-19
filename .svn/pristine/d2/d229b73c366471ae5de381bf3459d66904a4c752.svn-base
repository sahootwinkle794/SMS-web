
export const userResponseMapper = (user: any) => {
  if (!user) return null;

  return {
    id: user.id,
    name: user.name,
    mobileNo: user.mobile,
    emailId: user.email,
    roleId: user.role_unq_id,
    roleName: user.role?.role_name ?? null,
    status: user.status,
    createdBy: user.created_by,
    createdAt: user.created_at,
    updatedBy: user.updated_by,
    updatedAt: user.updated_at,
  };
};
