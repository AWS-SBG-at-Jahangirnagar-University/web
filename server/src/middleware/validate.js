export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const fieldErrors = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0] ? String(issue.path[0]) : '_root';
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return res.status(400).json({
      ok: false,
      error: 'Validation failed. Please review the highlighted fields.',
      fields: fieldErrors,
    });
  }

  req.validatedBody = result.data;
  return next();
};
