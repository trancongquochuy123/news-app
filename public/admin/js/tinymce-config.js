// public/js/tinymce-config.js
tinymce.init({
  selector: '#tinymce-editor',
  height: 500,
  plugins: 'advlist autolink lists link image charmap preview anchor ' +
    'searchreplace visualblocks code fullscreen ' +
    'insertdatetime media table code help wordcount',
  toolbar: 'undo redo | formatselect | bold italic backcolor | ' +
    'alignleft aligncenter alignright alignjustify | ' +
    'bullist numlist outdent indent | removeformat | help | image',

  images_upload_url: '/admin/news/uploadFile',
  automatic_uploads: true,
  file_picker_types: 'image',

  file_picker_callback: function (cb, value, meta) {
    if (meta.filetype === 'image') {
      let input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';

      input.onchange = function () {
        let file = this.files[0];
        let formData = new FormData();
        formData.append('file', file);

        fetch('/admin/news/uploadFile', {
          method: 'POST',
          body: formData
        })
          .then(res => res.json())
          .then(result => {
            if (result.success) {
              cb(result.file.url, { title: file.name });
            } else {
              alert(result.message || 'Upload thất bại');
            }
          })
          .catch(err => {
            console.error(err);
            alert('Upload lỗi: ' + err.message);
          });
      };

      input.click();
    }
  }
});
