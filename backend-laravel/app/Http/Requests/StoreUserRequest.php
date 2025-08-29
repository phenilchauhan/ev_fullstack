<?php
namespace App\Http\Requests;


use Illuminate\Foundation\Http\FormRequest;


class StoreUserRequest extends FormRequest
{
public function authorize(): bool { return true; }


    public function rules(): array
    {
        return [
                'name' => ['required','string','max:255'],
                'email' => ['required','email:rfc,dns','unique:users,email'],
                'roles' => ['required','array','min:1'],
                'roles.*' => ['required','string','in:Author,Editor,Subscriber,Administrator'],
            ];
    }
}