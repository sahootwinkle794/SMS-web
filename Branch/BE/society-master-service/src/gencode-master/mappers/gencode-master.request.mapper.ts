

export const gencodeReqMapper = (gencode: any) => {
    return {
        group_code: gencode.groupCode,
        gen_code: gencode.genCode,
        name: gencode.genName,
        status: gencode.status,
        created_by: gencode.createdBy ?? null
    }
};