import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
  Comment01Icon,
  ThumbsUpIcon,
  MessageAdd01Icon,
  UserIcon,
  ArrowDown01Icon,
} from "hugeicons-react";

import {
  getNewsComments,
  getRepliesComments,
  postCommentLike,
  createNewsComment,
} from "../../api/services/getNews/NewsDetail/NewsCommentsService";

const validationSchema = Yup.object().shape({
  title: Yup.string().required("عنوان دیدگاه الزامی است"),
  describe: Yup.string().required("متن دیدگاه الزامی است"),
});

const getUserIdFromToken = () => {
  try {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) return null;
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload?.accounts?.[0]?.id || null;
  } catch {
    return null;
  }
};

const NewsComments = ({ newsId }) => {
  const [comments, setComments] = useState([]);
  const [replies, setReplies] = useState({});
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(3);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchComments = async () => {
    if (!newsId) return;
    try {
      setLoading(true);
      const data = await getNewsComments(newsId);
      const list = Array.isArray(data) ? data : [];
      setComments(list);

      list.forEach((item) => {
        if (item.id) {
          fetchReplies(item.id);
        }
      });
    } catch {
      toast.error("دریافت دیدگاه‌ها ناموفق بود");
    } finally {
      setLoading(false);
    }
  };

  const fetchReplies = async (commentId) => {
    try {
      const data = await getRepliesComments(commentId);
      if (Array.isArray(data) && data.length > 0) {
        setReplies((prev) => ({ ...prev, [commentId]: data }));
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    fetchComments();
  }, [newsId]);

  const handleLike = async (commentId) => {
    try {
      await postCommentLike(commentId);
      toast.success("نظر شما ثبت شد");
      setComments((prev) =>
        prev.map((c) =>
          c.id === commentId
            ? {
                ...c,
                currentUserIsLike: !c.currentUserIsLike,
                likeCount: c.currentUserIsLike ? c.likeCount - 1 : c.likeCount + 1,
              }
            : c
        )
      );
    } catch (error) {
      toast.error(error?.response?.data?.message || "خطا در ثبت لایک");
    }
  };

  const handleSubmitComment = async (values, { resetForm, setSubmitting }) => {
    const userId = getUserIdFromToken();

    if (!userId) {
      toast.error("ابتدا وارد حساب کاربری خود شوید");
      setSubmitting(false);
      return;
    }

    const payload = {
      newsId,
      userIpAddress: "127.0.0.1",
      title: values.title,
      describe: values.describe,
      userId,
    };

    try {
      await createNewsComment(payload);
      toast.success("دیدگاه شما با موفقیت ثبت شد");
      resetForm();
      setIsModalOpen(false);
      fetchComments();
    } catch (error) {
      toast.error(error?.response?.data?.message || "خطا در ثبت دیدگاه");
    } finally {
      setSubmitting(false);
    }
  };

  const renderAvatar = (user) => {
    const pic = user?.currentPictureAddress;
    const isValidPic = pic && pic !== "undefined" && !pic.includes("null");

    if (isValidPic) {
      return (
        <img
          src={pic}
          alt={user?.fName || "avatar"}
          className="h-11 w-11 rounded-full object-cover"
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
      );
    }

    return (
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 text-neutral-400 dark:bg-neutral-800 dark:text-neutral-500">
        <UserIcon size={22} />
      </div>
    );
  };

  return (
    <div className="mt-8 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Comment01Icon size={22} className="text-[#0CBDE2]" />
          <h3 className="text-lg font-bold text-neutral-800 dark:text-white">نظرات</h3>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-[#0CBDE2] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#0aa6c7]"
        >
          <MessageAdd01Icon size={18} />
          ارسال دیدگاه جدید
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-8">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#0CBDE2] border-t-transparent" />
        </div>
      ) : comments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-200 py-10 text-center text-sm text-neutral-400 dark:border-neutral-800">
          هنوز دیدگاهی برای این خبر ثبت نشده است
        </div>
      ) : (
        <div className="space-y-4">
          {comments.slice(0, visibleCount).map((item) => {
            const commentReplies = replies[item.id] || [];
            const displayName =
              item.userFullName && item.userFullName !== "null null"
                ? item.userFullName
                : item.user?.userName || "کاربر سایت";

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-[#1f1f1f]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {renderAvatar(item.user)}
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-800 dark:text-neutral-100">
                        {displayName}
                      </h4>
                      {item.user?.userName && (
                        <span className="text-xs text-neutral-400">
                          @{item.user.userName.split("@")[0]}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleLike(item.id)}
                    className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs transition ${
                      item.currentUserIsLike
                        ? "bg-[#0CBDE2]/10 text-[#0CBDE2]"
                        : "text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                    }`}
                  >
                    <ThumbsUpIcon size={16} />
                    <span>{item.likeCount || 0}</span>
                  </button>
                </div>

                <p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-300">
                  {item.describe}
                </p>

                {commentReplies.length > 0 && (
                  <div className="mt-4 space-y-3 border-r-2 border-[#0CBDE2] pr-4">
                    {commentReplies.map((reply) => (
                      <div
                        key={reply.id}
                        className="rounded-xl bg-neutral-50 p-3.5 dark:bg-neutral-800/40"
                      >
                        <div className="flex items-center gap-2.5">
                          {renderAvatar(reply.user)}
                          <div>
                            <h5 className="text-xs font-semibold text-neutral-800 dark:text-neutral-100">
                              {reply.userFullName || "پاسخ‌دهنده"}
                            </h5>
                            <span className="text-[11px] text-neutral-400">
                              @{reply.user?.userName?.split("@")[0] || "admin"}
                            </span>
                          </div>
                        </div>
                        <p className="mt-2 text-xs leading-6 text-neutral-600 dark:text-neutral-300">
                          {reply.describe}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {visibleCount < comments.length && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 3)}
                className="flex items-center gap-2 rounded-xl border border-[#0CBDE2] px-5 py-2 text-xs font-medium text-[#0CBDE2] transition hover:bg-[#0CBDE2] hover:text-white"
              >
                <ArrowDown01Icon size={16} />
                مشاهده بیشتر
              </button>
            </div>
          )}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-[#1f1f1f]">
            <h3 className="mb-4 text-base font-bold text-neutral-800 dark:text-white">
              ارسال دیدگاه جدید
            </h3>

            <Formik
              initialValues={{ title: "", describe: "" }}
              validationSchema={validationSchema}
              onSubmit={handleSubmitComment}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-4">
                  <div>
                    <label className="mb-1 block text-xs text-neutral-500">عنوان</label>
                    <Field
                      name="title"
                      placeholder="عنوان دیدگاه را بنویسید..."
                      className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm outline-none transition focus:border-[#0CBDE2] dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                    />
                    <ErrorMessage
                      name="title"
                      component="span"
                      className="mt-1 block text-xs text-red-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs text-neutral-500">متن دیدگاه</label>
                    <Field
                      as="textarea"
                      rows={4}
                      name="describe"
                      placeholder="متن دیدگاه خود را بنویسید..."
                      className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm outline-none transition focus:border-[#0CBDE2] dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                    />
                    <ErrorMessage
                      name="describe"
                      component="span"
                      className="mt-1 block text-xs text-red-500"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="rounded-xl px-4 py-2 text-xs text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                    >
                      انصراف
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="rounded-xl bg-[#0CBDE2] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#0aa6c7] disabled:opacity-50"
                    >
                      {isSubmitting ? "در حال ارسال..." : "ثبت دیدگاه"}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsComments;
