import type { AxiosRequestConfig, AxiosError } from "axios";
import { api } from "./api";

export const customInstance = async <T>(
	url: string,
	options?: AxiosRequestConfig & { body?: string }
): Promise<T> => {
	const { body, ...config } = options ?? {};

	const { data } = await api.request<T>({
		...config,
		url,
		data: body
	});

	return data;
};

export type ErrorType<E> = AxiosError<E>;
export type BodyType<B> = B;
