'use strict';

(() => {
    const form = document.querySelector('#formulario');
    if (!form) return;

    const termos = document.querySelector('#termos');

    const fields = {
        email: document.querySelector('#email'),
        telefone: document.querySelector('#telefone'),
        cpf: document.querySelector('#cpf'),
        dataNascimento: document.querySelector('#dataNascimento')
    };

    const messages = {
        email: document.querySelector('#erroEmail'),
        telefone: document.querySelector('#erroTelefone'),
        cpf: document.querySelector('#erroCpf'),
        dataNascimento: document.querySelector('#erroDataNascimento'),
        termos: document.querySelector('#erroTermos')
    };

    const digits = value => value.replace(/\D/g, '');


    // Controle das mensagens e estados de validação
    function setError(field, message) {
        const error = messages[field.id];

        field.classList.toggle(
            'invalido',
            Boolean(message)
        );

        field.classList.toggle(
            'valido',
            !message && field.value.trim() !== ''
        );

        field.setAttribute(
            'aria-invalid',
            message ? 'true' : 'false'
        );

        if (error) {
            error.textContent = message;
        }

        return !message;
    }


    // Máscara automática do telefone
    function formatPhone(value) {
        const d = digits(value).slice(0, 11);

        if (d.length <= 2) {
            return d ? `(${d}` : '';
        }

        if (d.length <= 6) {
            return `(${d.slice(0, 2)}) ${d.slice(2)}`;
        }

        const split = d.length === 11 ? 7 : 6;

        return `(${d.slice(0, 2)}) ${d.slice(2, split)}-${d.slice(split)}`;
    }


    // Máscara automática do CPF
    function formatCpf(value) {
        const d = digits(value).slice(0, 11);

        return d.replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    }


    // Máscara automática da data de nascimento
    function formatDate(value) {
        const d = digits(value).slice(0, 8);

        if (d.length <= 2) {
            return d;
        }

        if (d.length <= 4) {
            return `${d.slice(0, 2)}/${d.slice(2)}`;
        }

        return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
    }


    // Validar e-mail
    function validEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(
            value.trim()
        );
    }


    // Validar telefone
    function validPhone(value) {
        const d = digits(value);

        if (d.length !== 10 && d.length !== 11) {
            return false;
        }

        const area = Number(d.slice(0, 2));
        const subscriber = d.slice(2);

        return area >= 11 &&
            area <= 99 &&
            !/^([0-9])\1+$/.test(subscriber) &&
            (
                d.length === 10
                    ? /^[2-5]/.test(subscriber)
                    : subscriber[0] === '9'
            );
    }


    // Validar CPF
    function validCpf(value) {
        const d = digits(value);

        if (
            d.length !== 11 ||
            /^([0-9])\1{10}$/.test(d)
        ) {
            return false;
        }

        const digit = (base, weight) => {

            const sum = [...base].reduce(
                (total, n, i) =>
                    total + Number(n) * (weight - i),
                0
            );

            const remainder = (sum * 10) % 11;

            return remainder === 10 ? 0 : remainder;
        };

        return digit(d.slice(0, 9), 10) === Number(d[9]) &&
            digit(d.slice(0, 10), 11) === Number(d[10]);
    }


    // Validar data de nascimento
    function validBirthDate(value) {

        const match =
            /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());

        if (!match) {
            return false;
        }

        const day = Number(match[1]);
        const month = Number(match[2]);
        const year = Number(match[3]);

        const date = new Date(year, month - 1, day);

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        return year >= 1900 &&
            date.getFullYear() === year &&
            date.getMonth() === month - 1 &&
            date.getDate() === day &&
            date <= today;
    }


    // Validar a aceitação dos termos
    function validateTerms() {

        const accepted = termos.checked;

        const message = accepted
            ? ''
            : 'Você precisa aceitar os Termos e Condições e a Política de Privacidade.';

        termos.classList.toggle(
            'invalido',
            !accepted
        );

        termos.setAttribute(
            'aria-invalid',
            accepted ? 'false' : 'true'
        );

        if (messages.termos) {
            messages.termos.textContent = message;
        }

        return accepted;
    }


    // Mensagens específicas de validação
    const validators = {

        email: value => !value.trim()
            ? 'Informe seu e-mail.'
            : !validEmail(value)
                ? 'Informe um e-mail válido.'
                : '',

        telefone: value => !value.trim()
            ? 'Informe seu telefone.'
            : !validPhone(value)
                ? 'Informe um telefone válido com DDD.'
                : '',

        cpf: value => !value.trim()
            ? 'Informe seu CPF.'
            : !validCpf(value)
                ? 'Informe um CPF válido.'
                : '',

        dataNascimento: value => !value.trim()
            ? 'Informe sua data de nascimento.'
            : !validBirthDate(value)
                ? 'Informe uma data válida no formato DD/MM/AAAA.'
                : ''

    };


    // Executar a validação de um campo
    function validate(key) {
        const field = fields[key];

        return setError(
            field,
            validators[key](field.value)
        );
    }


    // Aplicação das máscaras e validação dos campos
    Object.entries(fields).forEach(([key, field]) => {

        // Validar ao sair do campo
        field.addEventListener('blur', () => {

            if (field.value.trim()) {
                validate(key);
            }

        });


        // Aplicar máscaras durante a digitação
        field.addEventListener('input', () => {

            if (key === 'telefone') {
                field.value = formatPhone(field.value);
            }

            if (key === 'cpf') {
                field.value = formatCpf(field.value);
            }

            if (key === 'dataNascimento') {
                field.value = formatDate(field.value);
            }

            if (
                field.getAttribute('aria-invalid') === 'true' ||
                field.classList.contains('valido')
            ) {
                validate(key);
            }

        });

    });


    // Atualizar a mensagem dos termos após a seleção
    termos.addEventListener('change', () => {

        if (termos.hasAttribute('aria-invalid')) {
            validateTerms();
        }

    });


    // Validar o formulário antes do envio
    form.addEventListener('submit', event => {

        event.preventDefault();

        // Validar os quatro campos obrigatórios
        const results = Object.keys(fields).map(validate);

        // Verificar a aceitação dos termos
        const termsAccepted = validateTerms();

        // Impedir o prosseguimento caso existam erros
        if (
            results.includes(false) ||
            !termsAccepted
        ) {

            const firstInvalid = form.querySelector(
                '[aria-invalid="true"]'
            );

            firstInvalid?.focus();

            return;
        }

        // Exibir mensagem somente quando tudo estiver válido
        window.alert(
            'Dados validados! O formulário está pronto para integração com o envio.'
        );

    });


    // Funcionamento do botão Cancelar
    document.querySelector('#btnCancelar')
        ?.addEventListener('click', () => {

            // Restaurar os campos
            form.reset();

            // Remover os estados de validação
            Object.values(fields).forEach(field => {

                field.classList.remove(
                    'valido',
                    'invalido'
                );

                field.removeAttribute('aria-invalid');

            });

            // Remover o estado de erro dos termos
            termos.classList.remove(
                'valido',
                'invalido'
            );

            termos.removeAttribute('aria-invalid');

            // Limpar todas as mensagens
            Object.values(messages).forEach(message => {

                if (message) {
                    message.textContent = '';
                }

            });

            fields.email.focus();

        });

})();