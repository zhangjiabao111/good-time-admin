declare namespace USER {
  type FileUploadArrayRequest = {
    files?: FileUploadRequest[];
  };

  type FileUploadRequest = {
    userId?: string;
    /** 文件名 */
    fileName?: string;
    /** 文件类型 */
    contentType?: string;
    /** 文件大小 */
    fileSize?: number;
    /** 文件内容字节数组 */
    fileContent?: number[];
    /** 文件扩展名 */
    extension?: string;
    /** 新增小程序专用字段
 小程序临时路径 */
    miniAppFilePath?: string;
    /** 是否来自小程序上传 */
    isMiniAppUpload?: boolean;
  };
}
