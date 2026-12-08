import { RequestHandler } from "express";
import { bookService } from "./book.service";
import sendResponse from "../../utils/sendResponse";

const createBook : RequestHandler = async (req, res, next) => {
    try{
        const result = await bookService.createBook(req.body);
        sendResponse(res, {message: "Book created successfully", statusCode: 201, success: true, data: result})
    }
    catch(err) {
        next(err)
    }
}

const getBooks : RequestHandler = async(req, res) => {
    try{
        const result = await bookService.getBooks(req.query.search as string);
        sendResponse(res, {statusCode: 200, message:"Hurray! All books are here", success: true, data: result})

    }
    catch(err: unknown) {
        sendResponse(res, {message: err instanceof Error ? err?.message : "Something went wrong", statusCode: 404, success: false, error: err })
    }
}

const updateBook : RequestHandler = async(req, res) => {
     try {
       const id = req.params.id;

       const result = await bookService.updateBook(id as string, req.body);
       res.send({
         message: "Book updated successfully",
         data: result,
       });
     } catch (error: unknown) {
       res.send({
         message:
           error instanceof Error ? error.message : "Something went wrong",
         data: error,
       });
     }
}

const deleteBook :RequestHandler = async(req, res) => {
    try{
        const id = req.params.id as string;
        const result = await bookService.deleteBook(id)
        res.send({
          message: "Book deleted successfully",
          data: result,
        });
    }

    catch(error: unknown) {
      res.send({
      message: error instanceof Error ? error.message : "Something went wrong",
      data: error,
    });
    }
}

export const bookController = {
    createBook,
    getBooks,
    updateBook,
    deleteBook
}